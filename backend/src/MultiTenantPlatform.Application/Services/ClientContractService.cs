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
    public class ClientContractService : IClientContractService
    {
        private readonly IUnitOfWork _unitOfWork;
        private readonly IMapper _mapper;
        private readonly ICurrentUserService _currentUserService;

        public ClientContractService(
            IUnitOfWork unitOfWork,
            IMapper mapper,
            ICurrentUserService currentUserService)
        {
            _unitOfWork = unitOfWork;
            _mapper = mapper;
            _currentUserService = currentUserService;
        }

        public async Task<List<ClientContractDto>> GetAllAsync(
            int? clientId = null,
            bool? isActive = null)
        {
            var currentUser = GetCurrentTenantUser();

            if (clientId.HasValue && clientId.Value <= 0)
            {
                throw new ArgumentException(
                    "Invalid client ID.");
            }

            var contracts = await _unitOfWork
                .ClientContractRepository
                .GetContractsAsync(
                    currentUser.TenantId,
                    clientId,
                    isActive);

            return _mapper.Map<List<ClientContractDto>>(contracts);
        }

        public async Task<ClientContractDto> GetByIdAsync(int id)
        {
            var currentUser = GetCurrentTenantUser();

            var contract = await GetContractOrThrowAsync(
                id,
                currentUser.TenantId);

            return _mapper.Map<ClientContractDto>(contract);
        }

        public async Task<ClientContractDto> AddAsync(
            ClientContractDto dto)
        {
            var currentUser = GetCurrentTenantUser();

            ValidateContract(dto);

            // Validate that the client belongs to the current tenant.
            await ValidateClientAsync(
                dto.ClientId,
                currentUser.TenantId);

            // Validate the contract reference.
            await ValidateContractReferenceAsync(
                dto.ContractRef,
                currentUser.TenantId);

            var contract = _mapper.Map<ClientContract>(dto);

            // System-managed properties.
            contract.Id = 0;
            contract.TenantId = currentUser.TenantId;
            contract.CreatedByUserId = currentUser.UserId;
            contract.CreatedAt = DateTimeOffset.UtcNow;
            contract.IsDeleted = false;

            var createdContract = await _unitOfWork
                .ClientContractRepository
                .AddAsync(contract);

            await _unitOfWork.CommitAsync();

            return await GetByIdAsync(createdContract.Id);
        }

        public Task<ClientContractDto> UpdateAsync(
    int id,
    ClientContractDto dto)
        {
            return _unitOfWork.ExecutePPMTransactionAsync(
                () => UpdateCoreAsync(id, dto));
        }
        private async Task<ClientContractDto> UpdateCoreAsync(
            int id,
            ClientContractDto dto)
        {
            var currentUser = GetCurrentTenantUser();

            var contract = await GetContractOrThrowAsync(
                id,
                currentUser.TenantId);

            ValidateContract(dto);

            // A contract cannot be moved to another client
            // once maintenance lines have been created.
            if (contract.ClientId != dto.ClientId)
            {
                var hasPMLines = await _unitOfWork
                    .ClientContractRepository
                    .HasPMLinesAsync(
                        contract.Id,
                        currentUser.TenantId);

                if (hasPMLines)
                {
                    throw new InvalidOperationException(
                        "The client cannot be changed because " +
                        "the contract contains maintenance lines.");
                }
            }

            // An active contract must have an active client.
            // Also validate the new client when changing ownership.
            if (dto.IsActive ||
                contract.ClientId != dto.ClientId)
            {
                await ValidateClientAsync(
                    dto.ClientId,
                    currentUser.TenantId);
            }

            // Exclude the current contract from the duplicate check.
            await ValidateContractReferenceAsync(
                dto.ContractRef,
                currentUser.TenantId,
                contract.Id);

            // Update permitted properties only.
            // AutoMapper ignores system-managed properties.

            bool contractDatesChanged =
    contract.StartDate != dto.StartDate ||
    contract.ExpiryDate != dto.ExpiryDate;
            _mapper.Map(dto, contract);

            if (contractDatesChanged)
            {
                await ReconcileContractVisitsAsync(
                    contract,
                    currentUser.UserId);
            }

            // The contract is already tracked by EF Core.
            await _unitOfWork.CommitAsync();

            return await GetByIdAsync(contract.Id);
        }

        public Task<ClientContractDto> UpdateStatusAsync(
    int id,
    bool isActive)
        {
            return _unitOfWork.ExecutePPMTransactionAsync(
                () => UpdateStatusCoreAsync(id, isActive));
        }
        private async Task<ClientContractDto> UpdateStatusCoreAsync(
            int id,
            bool isActive)
        {
            var currentUser = GetCurrentTenantUser();

            var contract = await GetContractOrThrowAsync(
                id,
                currentUser.TenantId);

            // Do not activate contracts belonging to inactive clients.
            if (isActive)
            {
                await ValidateClientAsync(
                    contract.ClientId,
                    currentUser.TenantId);
            }

            contract.IsActive = isActive;

            await _unitOfWork.CommitAsync();

            return _mapper.Map<ClientContractDto>(contract);
        }

        public async Task RemoveAsync(int id)
        {
            await _unitOfWork.ExecutePPMTransactionAsync(
                async () =>
                {
                    await RemoveCoreAsync(id);

                    return true;
                });
        }
        private async Task RemoveCoreAsync(int id)
        {
            var currentUser = GetCurrentTenantUser();

            var contract = await GetContractOrThrowAsync(
                id,
                currentUser.TenantId);

            var hasPMLines = await _unitOfWork
                .ClientContractRepository
                .HasPMLinesAsync(
                    contract.Id,
                    currentUser.TenantId);

            if (hasPMLines)
            {
                throw new InvalidOperationException(
                    "The contract cannot be deleted because it " +
                    "contains maintenance lines. " +
                    "Deactivate the contract instead.");
            }

            // Soft delete only.
            contract.IsActive = false;
            contract.IsDeleted = true;

            await _unitOfWork.CommitAsync();
        }

        // ==========================================
        // Private methods
        // ==========================================
        private async Task ReconcileContractVisitsAsync(
    ClientContract contract,
    int? userId)
        {
            var lines = await _unitOfWork.PMLineRepository
                .GetLinesByContractIdAsync(
                    contract.Id,
                    contract.TenantId);

            foreach (var existingLine in lines)
            {
                var line = await _unitOfWork.PMLineRepository
                    .GetLineAsync(
                        existingLine.Id,
                        contract.TenantId);

                if (line == null)
                {
                    continue;
                }

                var visits = await _unitOfWork.PMVisitRepository
                    .GetAllOccurrencesAsync(
                        line.Id,
                        contract.TenantId);

                var planningEndDate =
                    PMVisitPlanner.GetPlanningEndDate(
                        line,
                        contract);

                PMVisitPlanner.ReconcileVisits(
                    line,
                    contract,
                    visits,
                    planningEndDate,
                    userId);
            }
        }
        private (int TenantId, int UserId)
            GetCurrentTenantUser()
        {
            var currentUser = _currentUserService.GetCurrentUser();

            if (currentUser == null ||
                !currentUser.TenantId.HasValue ||
                currentUser.TenantId.Value <= 0)
            {
                throw new UnauthorizedAccessException(
                    "Current user is not associated with a tenant.");
            }

            return (
                currentUser.TenantId.Value,
                currentUser.UserId
            );
        }

        private async Task<ClientContract> GetContractOrThrowAsync(
            int id,
            int tenantId)
        {
            if (id <= 0)
            {
                throw new ArgumentException(
                    "Invalid contract ID.");
            }

            var contract = await _unitOfWork
                .ClientContractRepository
                .GetContractAsync(id, tenantId);

            if (contract == null)
            {
                throw new KeyNotFoundException(
                    "Contract not found.");
            }

            return contract;
        }

        private async Task ValidateClientAsync(
            int clientId,
            int tenantId)
        {
            if (clientId <= 0)
            {
                throw new ArgumentException(
                    "Please select a valid client.");
            }

            var client = (await _unitOfWork
                .ClientRepository
                .Where(x =>
                    x.Id == clientId &&
                    x.TenantId == tenantId &&
                    x.IsActive &&
                    !x.IsDeleted))
                .FirstOrDefault();

            if (client == null)
            {
                throw new ArgumentException(
                    "Invalid or inactive client.");
            }
        }

        private async Task ValidateContractReferenceAsync(
            string contractRef,
            int tenantId,
            int? excludeContractId = null)
        {
            var exists = await _unitOfWork
                .ClientContractRepository
                .ContractRefExistsAsync(
                    tenantId,
                    contractRef,
                    excludeContractId);

            if (exists)
            {
                throw new InvalidOperationException(
                    "A contract with this reference already exists.");
            }
        }

        private static void ValidateContract(
            ClientContractDto dto)
        {
            if (dto == null)
            {
                throw new ArgumentException(
                    "Contract information is required.");
            }

            if (dto.ClientId <= 0)
            {
                throw new ArgumentException(
                    "Please select a client.");
            }

            if (string.IsNullOrWhiteSpace(dto.ContractRef))
            {
                throw new ArgumentException(
                    "Contract reference is required.");
            }

            dto.ContractRef = dto.ContractRef.Trim();

            if (dto.ContractRef.Length > 100)
            {
                throw new ArgumentException(
                    "Contract reference cannot exceed 100 characters.");
            }

            dto.PONumber = NormalizeOptionalText(dto.PONumber);

            if (dto.PONumber != null &&
                dto.PONumber.Length > 100)
            {
                throw new ArgumentException(
                    "PO number cannot exceed 100 characters.");
            }

            if (dto.StartDate == default)
            {
                throw new ArgumentException(
                    "Contract start date is required.");
            }

            if (dto.ExpiryDate.HasValue &&
                dto.ExpiryDate.Value < dto.StartDate)
            {
                throw new ArgumentException(
                    "Contract expiry date cannot be earlier " +
                    "than the start date.");
            }

            dto.Description =
                NormalizeOptionalText(dto.Description);

            dto.AdditionalInformation =
                NormalizeOptionalText(dto.AdditionalInformation);
        }

        private static string? NormalizeOptionalText(
            string? value)
        {
            return string.IsNullOrWhiteSpace(value)
                ? null
                : value.Trim();
        }
    }
}