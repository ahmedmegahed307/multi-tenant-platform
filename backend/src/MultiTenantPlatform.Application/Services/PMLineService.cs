using AutoMapper;
using MultiTenantPlatform.Application.IServices;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using MultiTenantPlatform.Domain.UnitOfWork;
using MultiTenantPlatform.Domain.Models.Entities;
using MultiTenantPlatform.Application.DTOs;

namespace MultiTenantPlatform.Application.Services
{
    public class PMLineService : IPMLineService
    {
        private readonly IUnitOfWork _unitOfWork;
        private readonly IMapper _mapper;
        private readonly ICurrentUserService _currentUserService;

        public PMLineService(
            IUnitOfWork unitOfWork,
            IMapper mapper,
            ICurrentUserService currentUserService)
        {
            _unitOfWork = unitOfWork;
            _mapper = mapper;
            _currentUserService = currentUserService;
        }

        public async Task<List<PMLineDto>> GetAllByContractIdAsync(
            int clientContractId)
        {
            var currentUser = GetCurrentCompanyUser();

            await GetContractOrThrowAsync(
                clientContractId,
                currentUser.CompanyId);

            var lines = await _unitOfWork.PMLineRepository
                .GetLinesByContractIdAsync(
                    clientContractId,
                    currentUser.CompanyId);

            foreach (var line in lines)
            {
                ValidateRelatedOwnership(
                    line,
                    currentUser.CompanyId);
            }

            return _mapper.Map<List<PMLineDto>>(lines);
        }

        public async Task<PMLineDto> GetByIdAsync(int id)
        {
            var currentUser = GetCurrentCompanyUser();

            var line = await GetLineOrThrowAsync(
                id,
                currentUser.CompanyId);

            return _mapper.Map<PMLineDto>(line);
        }

        public async Task<PMLineDto> AddAsync(PMLineDto dto)
        {
            var currentUser = GetCurrentCompanyUser();

            ValidatePMLine(dto);

            var createdLine = await _unitOfWork
                .ExecutePPMTransactionAsync(async () =>
                {
                    var contract = await GetContractOrThrowAsync(
                        dto.ClientContractId,
                        currentUser.CompanyId);

                    await ValidateClientAsync(
                        contract.ClientId,
                        currentUser.CompanyId);

                    ValidateFirstServiceDate(
                        dto.FirstServiceDate,
                        contract);

                    await ValidateJobSubTypeAsync(
                        dto.JobSubTypeId,
                        currentUser.CompanyId);

                    var assetIds = dto.AssetIds ??
                                   new List<int>();

                    await ValidateAssetsAsync(
                        assetIds,
                        contract.ClientId,
                        currentUser.CompanyId);

                    var lastExternalId = await _unitOfWork
                        .PMLineRepository
                        .GetLastExternalIdAsync(
                            contract.Id,
                            currentUser.CompanyId);

                    var line = _mapper.Map<PMLine>(dto);

                    line.Id = 0;
                    line.CompanyId = currentUser.CompanyId;
                    line.ClientContractId = contract.Id;

                    line.ExternalId = lastExternalId + 1;

                    line.RecurrenceEffectiveDate = null;

                    line.CreatedAt = DateTimeOffset.UtcNow;
                    line.CreatedByUserId = currentUser.UserId;
                    line.IsDeleted = false;

                    // Create asset relationships.
                    ApplyAssetSelection(
                        line,
                        new List<PMLineAsset>(),
                        assetIds,
                        currentUser.UserId);

                    // Calculate the initial planned visits.
                    var planningEndDate =
                        PMVisitPlanner.GetPlanningEndDate(
                            line,
                            contract);

                    PMVisitPlanner.ReconcileVisits(
                        line,
                        contract,
                        new List<PMVisit>(),
                        planningEndDate,
                        currentUser.UserId);

                    // EF Core will save the line together with
                    // its asset relationships and planned visits.
                    return await _unitOfWork.PMLineRepository
                        .AddAsync(line);
                });

            return await GetByIdAsync(createdLine.Id);
        }

        public async Task<PMLineDto> UpdateAsync(
            int id,
            PMLineDto dto)
        {
            var currentUser = GetCurrentCompanyUser();

            ValidatePMLine(dto);

            await _unitOfWork.ExecutePPMTransactionAsync(
                async () =>
                {
                    var line = await GetLineOrThrowAsync(
                        id,
                        currentUser.CompanyId);

                    if (line.ClientContractId != dto.ClientContractId)
                    {
                        throw new InvalidOperationException(
                            "A PM Line cannot be moved to " +
                            "another contract.");
                    }

                    var contract = await GetContractOrThrowAsync(
                        line.ClientContractId,
                        currentUser.CompanyId);

                    if (dto.IsActive || dto.AssetIds != null)
                    {
                        await ValidateClientAsync(
                            contract.ClientId,
                            currentUser.CompanyId);
                    }

                    await ValidateJobSubTypeAsync(
                        dto.JobSubTypeId,
                        currentUser.CompanyId);

                    // Detect recurrence changes before mapping.
                    bool recurrenceChanged =
                        line.VisitsPerYear != dto.VisitsPerYear ||
                        line.FirstServiceDate != dto.FirstServiceDate;

                    bool durationChanged =
                        line.EstimatedDuration !=
                        dto.EstimatedDuration;

                    var existingVisits = await _unitOfWork
                        .PMVisitRepository
                        .GetAllOccurrencesAsync(
                            line.Id,
                            currentUser.CompanyId);

                    if (recurrenceChanged)
                    {
                        ValidateFirstServiceDate(
                            dto.FirstServiceDate,
                            contract);

                        if (!dto.EffectiveDate.HasValue)
                        {
                            throw new ArgumentException(
                                "An effective date is required " +
                                "when changing the recurrence.");
                        }

                        var effectiveDate = dto.EffectiveDate.Value;

                        ValidateEffectiveDate(
                            line,
                            contract,
                            existingVisits,
                            effectiveDate);

                        // Materialize any missing old occurrences
                        // before the new recurrence takes effect.
                        PMVisitPlanner.ReconcileVisits(
                            line,
                            contract,
                            existingVisits,
                            effectiveDate.AddDays(-1),
                            currentUser.UserId);

                        line.RecurrenceEffectiveDate =
                            effectiveDate;
                    }

                    // Validate and update assets only when supplied.
                    if (dto.AssetIds != null)
                    {
                        await ValidateAssetsAsync(
                            dto.AssetIds,
                            contract.ClientId,
                            currentUser.CompanyId);

                        var existingAssetLinks = await _unitOfWork
                            .PMLineRepository
                            .GetAssetLinksAsync(
                                line.Id,
                                currentUser.CompanyId);

                        ApplyAssetSelection(
                            line,
                            existingAssetLinks,
                            dto.AssetIds,
                            currentUser.UserId);
                    }

                    // Update normal editable properties.
                    _mapper.Map(dto, line);

                    var planningEndDate =
                        PMVisitPlanner.GetPlanningEndDate(
                            line,
                            contract);

                    // Reconcile future visits using the new settings.
                    PMVisitPlanner.ReconcileVisits(
                        line,
                        contract,
                        existingVisits,
                        planningEndDate,
                        currentUser.UserId,
                        durationChanged);

                    return line.Id;
                });

            return await GetByIdAsync(id);
        }

        public async Task<List<PMVisitDto>> GetVisitsAsync(
            int pmLineId)
        {
            var currentUser = GetCurrentCompanyUser();

            await GetLineOrThrowAsync(
                pmLineId,
                currentUser.CompanyId);

            var visits = await _unitOfWork.PMVisitRepository
                .GetVisitsByPMLineIdAsync(
                    pmLineId,
                    currentUser.CompanyId);

            return _mapper.Map<List<PMVisitDto>>(visits);
        }

        public async Task<List<PMVisitDto>> RecalculateVisitsAsync(
            int pmLineId,
            DateOnly? throughDate = null)
        {
            var currentUser = GetCurrentCompanyUser();

            await _unitOfWork.ExecutePPMTransactionAsync(
                async () =>
                {
                    var line = await GetLineOrThrowAsync(
                        pmLineId,
                        currentUser.CompanyId);

                    var contract = await GetContractOrThrowAsync(
                        line.ClientContractId,
                        currentUser.CompanyId);

                    var existingVisits = await _unitOfWork
                        .PMVisitRepository
                        .GetAllOccurrencesAsync(
                            line.Id,
                            currentUser.CompanyId);

                    var planningEndDate =
                        PMVisitPlanner.GetPlanningEndDate(
                            line,
                            contract);

                    if (throughDate.HasValue &&
                        throughDate.Value > planningEndDate)
                    {
                        planningEndDate = throughDate.Value;
                    }

                    PMVisitPlanner.ReconcileVisits(
                        line,
                        contract,
                        existingVisits,
                        planningEndDate,
                        currentUser.UserId);

                    return line.Id;
                });

            return await GetVisitsAsync(pmLineId);
        }

        // ==========================================
        // Asset Management
        // ==========================================

        private static void ApplyAssetSelection(
            PMLine line,
            List<PMLineAsset> existingLinks,
            IEnumerable<int> assetIds,
            int? userId)
        {
            var selectedAssetIds = assetIds.ToHashSet();

            var existingByAssetId = existingLinks
                .ToDictionary(x => x.AssetId);

            // Remove or restore existing associations.
            foreach (var link in existingLinks)
            {
                bool selected = selectedAssetIds
                    .Contains(link.AssetId);

                link.IsActive = selected;
                link.IsDeleted = !selected;
            }

            // Create new associations only.
            foreach (var assetId in selectedAssetIds)
            {
                if (existingByAssetId.ContainsKey(assetId))
                {
                    continue;
                }

                var link = new PMLineAsset
                {
                    CompanyId = line.CompanyId,
                    PMLineId = line.Id,
                    PMLine = line,

                    AssetId = assetId,

                    IsActive = true,
                    IsDeleted = false,

                    CreatedAt = DateTimeOffset.UtcNow,
                    CreatedByUserId = userId
                };

                line.PMLineAssets.Add(link);
            }
        }

        private async Task ValidateAssetsAsync(
            IEnumerable<int> assetIds,
            int clientId,
            int companyId)
        {
            var ids = assetIds
                .Distinct()
                .ToList();

            if (ids.Any(x => x <= 0))
            {
                throw new ArgumentException(
                    "Invalid asset selection.");
            }

            if (ids.Count == 0)
            {
                return;
            }

            var assets = await _unitOfWork.AssetRepository
                .Where(x =>
                    ids.Contains(x.Id) &&
                    x.CompanyId == companyId &&
                    x.ClientId == clientId &&
                    x.IsActive &&
                    !x.IsDeleted);

            var validAssetIds = assets
                .Select(x => x.Id)
                .ToHashSet();

            if (ids.Any(x => !validAssetIds.Contains(x)))
            {
                throw new ArgumentException(
                    "One or more selected assets are invalid, " +
                    "inactive or do not belong to the client.");
            }
        }

        // ==========================================
        // Validation
        // ==========================================

        private static void ValidatePMLine(PMLineDto dto)
        {
            if (dto == null)
            {
                throw new ArgumentException(
                    "PM Line information is required.");
            }

            if (dto.ClientContractId <= 0)
            {
                throw new ArgumentException(
                    "Please select a valid contract.");
            }

            if (string.IsNullOrWhiteSpace(dto.Description))
            {
                throw new ArgumentException(
                    "Description is required.");
            }

            dto.Description = dto.Description.Trim();

            if (!PMVisitPlanner.IsValidFrequency(
                    dto.VisitsPerYear))
            {
                throw new ArgumentException(
                    "Visits per year must be " +
                    "1, 2, 3, 4, 6 or 12.");
            }

            if (dto.FirstServiceDate == default)
            {
                throw new ArgumentException(
                    "First service date is required.");
            }

            if (dto.EstimatedDuration <= 0)
            {
                throw new ArgumentException(
                    "Estimated duration must be greater than zero.");
            }

            if (dto.JobSubTypeId <= 0)
            {
                throw new ArgumentException(
                    "Please select a job subtype.");
            }

            if (dto.AmountPerVisit < 0 ||
                dto.AmountPerVisit > 9999999999999999.99m)
            {
                throw new ArgumentException(
                    "Invalid amount per visit.");
            }

            if (decimal.Round(dto.AmountPerVisit, 2) !=
                dto.AmountPerVisit)
            {
                throw new ArgumentException(
                    "Amount per visit cannot have more " +
                    "than two decimal places.");
            }

            dto.Comments =
                string.IsNullOrWhiteSpace(dto.Comments)
                    ? null
                    : dto.Comments.Trim();
        }

        private static void ValidateFirstServiceDate(
            DateOnly firstServiceDate,
            ClientContract contract)
        {
            if (!PMVisitPlanner.IsWithinContract(
                    firstServiceDate,
                    contract))
            {
                throw new ArgumentException(
                    "The first service date must be within " +
                    "the contract dates.");
            }
        }

        private static void ValidateEffectiveDate(
            PMLine line,
            ClientContract contract,
            List<PMVisit> existingVisits,
            DateOnly effectiveDate)
        {
            if (effectiveDate < PMVisitPlanner.GetToday())
            {
                throw new ArgumentException(
                    "The recurrence effective date " +
                    "cannot be in the past.");
            }

            if (line.RecurrenceEffectiveDate.HasValue &&
                effectiveDate <
                    line.RecurrenceEffectiveDate.Value)
            {
                throw new ArgumentException(
                    "The effective date cannot be earlier " +
                    "than the previous recurrence change.");
            }

            if (contract.ExpiryDate.HasValue &&
                effectiveDate > contract.ExpiryDate.Value)
            {
                throw new ArgumentException(
                    "The effective date cannot be after " +
                    "the contract expiry date.");
            }

            var conflictsWithGeneratedVisit = existingVisits
                .Any(x =>
                    PMVisitPlanner.IsGenerated(x) &&
                    (x.OccurrenceDate >= effectiveDate ||
                     x.PlannedDate >= effectiveDate));

            if (conflictsWithGeneratedVisit)
            {
                throw new InvalidOperationException(
                    "The recurrence change must take effect " +
                    "after the latest generated visit.");
            }
        }

        private async Task ValidateJobSubTypeAsync(
            int jobSubTypeId,
            int companyId)
        {
            var jobSubType = (await _unitOfWork
                .JobSubTypeRepository
                .Where(x =>
                    x.Id == jobSubTypeId &&
                    x.CompanyId == companyId &&
                    x.IsActive &&
                    !x.IsDeleted))
                .FirstOrDefault();

            if (jobSubType == null)
            {
                throw new ArgumentException(
                    "Invalid or inactive job subtype.");
            }

            var jobType = (await _unitOfWork
                .JobTypeRepository
                .Where(x =>
                    x.Id == jobSubType.JobTypeId &&
                    x.CompanyId == companyId &&
                    x.IsActive &&
                    !x.IsDeleted))
                .FirstOrDefault();

            if (jobType == null)
            {
                throw new ArgumentException(
                    "The selected subtype does not have " +
                    "a valid active job type.");
            }
        }

        private async Task ValidateClientAsync(
            int clientId,
            int companyId)
        {
            var client = (await _unitOfWork.ClientRepository
                .Where(x =>
                    x.Id == clientId &&
                    x.CompanyId == companyId &&
                    x.IsActive &&
                    !x.IsDeleted))
                .FirstOrDefault();

            if (client == null)
            {
                throw new ArgumentException(
                    "Invalid or inactive client.");
            }
        }

        private static void ValidateRelatedOwnership(
            PMLine line,
            int companyId)
        {
            if (line.JobSubType == null ||
                line.JobSubType.CompanyId != companyId)
            {
                throw new InvalidOperationException(
                    "The PM Line has an invalid job subtype.");
            }
        }

        // ==========================================
        // Entity Retrieval
        // ==========================================

        private async Task<ClientContract> GetContractOrThrowAsync(
            int id,
            int companyId)
        {
            var contract = await _unitOfWork
                .ClientContractRepository
                .GetContractAsync(id, companyId);

            if (contract == null)
            {
                throw new KeyNotFoundException(
                    "Contract not found.");
            }

            return contract;
        }

        private async Task<PMLine> GetLineOrThrowAsync(
            int id,
            int companyId)
        {
            var line = await _unitOfWork.PMLineRepository
                .GetLineAsync(id, companyId);

            if (line == null)
            {
                throw new KeyNotFoundException(
                    "PM Line not found.");
            }

            await GetContractOrThrowAsync(
                line.ClientContractId,
                companyId);

            ValidateRelatedOwnership(line, companyId);

            return line;
        }

        private (int CompanyId, int? UserId)
            GetCurrentCompanyUser()
        {
            var currentUser =
                _currentUserService.GetCurrentUser();

            if (currentUser == null ||
                !currentUser.CompanyId.HasValue ||
                currentUser.CompanyId.Value <= 0)
            {
                throw new UnauthorizedAccessException(
                    "Current user is not associated " +
                    "with a company.");
            }

            return (
                currentUser.CompanyId.Value,
                currentUser.UserId
            );
        }
    }
}