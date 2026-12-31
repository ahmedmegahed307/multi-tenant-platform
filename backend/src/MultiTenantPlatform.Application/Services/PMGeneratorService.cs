using AutoMapper;
using Microsoft.Extensions.Logging;
using MultiTenantPlatform.Application.IServices;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using MultiTenantPlatform.Domain.UnitOfWork;
using MultiTenantPlatform.Domain.Models.Entities;
using MultiTenantPlatform.Domain.Enums;
using MultiTenantPlatform.Application.DTOs;

namespace MultiTenantPlatform.Application.Services
{
    public class PMGeneratorService : IPMGeneratorService
    {
        private readonly IUnitOfWork _unitOfWork;
        private readonly IMapper _mapper;
        private readonly ICurrentUserService _currentUserService;
        private readonly IJobService _jobService;
        private readonly IMSAssetTypeService _msAssetTypeService;
        private readonly IMSJobSubtypeService _msJobSubtypeService;
        private readonly ILogger<PMGeneratorService> _logger;

        public PMGeneratorService(
            IUnitOfWork unitOfWork,
            IMapper mapper,
            ICurrentUserService currentUserService,
            IJobService jobService,
            IMSAssetTypeService msAssetTypeService,
            IMSJobSubtypeService msJobSubtypeService,
            ILogger<PMGeneratorService> logger)
        {
            _unitOfWork = unitOfWork;
            _mapper = mapper;
            _currentUserService = currentUserService;
            _jobService = jobService;
            _msAssetTypeService = msAssetTypeService;
            _msJobSubtypeService = msJobSubtypeService;
            _logger = logger;
        }

        // ==========================================
        // Monthly Preview
        // ==========================================

        public async Task<List<PMGenerationRunItemDto>> PreviewAsync(
            int year,
            int month)
        {
            var user = GetCurrentTenantUser();

            var period = GetPeriod(year, month);

            await PreparePlanningPeriodAsync(
                user.TenantId,
                user.UserId,
                period.EndExclusive.AddDays(-1));

            var visits = await _unitOfWork.PMVisitRepository
                .GetVisitsByPeriodAsync(
                    user.TenantId,
                    period.Start,
                    period.EndExclusive);

            var result = new List<PMGenerationRunItemDto>();

            foreach (var visit in visits)
            {
                var item = CreateHistoryItem(
                    visit,
                    user.TenantId,
                    user.UserId);

                var eligibility = CheckEligibility(
                    visit,
                    user.TenantId);

                item.Outcome = eligibility.Outcome;
                item.Message = eligibility.Message;

                if (visit.Job != null)
                {
                    item.JobId = visit.Job.Id;
                    item.JobExternalId = visit.Job.ExternalId;
                }

                result.Add(
                    _mapper.Map<PMGenerationRunItemDto>(item));
            }

            return result;
        }

        // ==========================================
        // Monthly Generation
        // ==========================================

        public async Task<PMGenerationRunDto> GenerateAsync(
            int year,
            int month)
        {
            var user = GetCurrentTenantUser();

            var period = GetPeriod(year, month);

            // Recalculate and retrieve the latest data.
            // Never trust an earlier frontend preview.
            await PreparePlanningPeriodAsync(
                user.TenantId,
                user.UserId,
                period.EndExclusive.AddDays(-1));

            var visits = await _unitOfWork.PMVisitRepository
                .GetVisitsByPeriodAsync(
                    user.TenantId,
                    period.Start,
                    period.EndExclusive);

            return await ExecuteRunAsync(
                visits,
                year,
                month,
                false,
                user.TenantId,
                user.UserId);
        }

        // ==========================================
        // Individual Visit Generation
        // ==========================================

        public async Task<PMGenerationRunDto> GenerateVisitAsync(
            int pmVisitId)
        {
            var user = GetCurrentTenantUser();

            var visit = await _unitOfWork.PMVisitRepository
                .GetVisitAsync(
                    pmVisitId,
                    user.TenantId);

            if (visit == null)
            {
                throw new KeyNotFoundException(
                    "Planned visit not found.");
            }

            return await ExecuteRunAsync(
                new List<PMVisit> { visit },
                visit.PlannedDate.Year,
                visit.PlannedDate.Month,
                true,
                user.TenantId,
                user.UserId);
        }

        // ==========================================
        // Execute a Generation Run
        // ==========================================

        private async Task<PMGenerationRunDto> ExecuteRunAsync(
            List<PMVisit> visits,
            int year,
            int month,
            bool isSingleVisit,
            int tenantId,
            int userId)
        {
            // Save the run and its pending items first.
            var run = await _unitOfWork.ExecutePPMTransactionAsync(
                async () =>
                {
                    var generationRun = new PMGenerationRun
                    {
                        TenantId = tenantId,
                        Year = year,
                        Month = month,
                        IsSingleVisit = isSingleVisit,

                        StartedAt = DateTimeOffset.UtcNow,
                        Status = "Running",
                        TotalVisits = visits.Count,

                        CreatedAt = DateTimeOffset.UtcNow,
                        CreatedByUserId = userId,

                        IsActive = true,
                        IsDeleted = false
                    };

                    foreach (var visit in visits)
                    {
                        var item = CreateHistoryItem(
                            visit,
                            tenantId,
                            userId);

                        item.PMGenerationRun = generationRun;

                        generationRun.Items.Add(item);
                    }

                    return await _unitOfWork
                        .PMGenerationRunRepository
                        .AddAsync(generationRun);
                });

            var itemIds = run.Items
                .Select(x => x.Id)
                .ToList();

            // Every item has its own transaction.
            foreach (var itemId in itemIds)
            {
                try
                {
                    await ProcessItemAsync(
                        run.Id,
                        itemId,
                        year,
                        month,
                        tenantId,
                        userId);
                }
                catch (Exception ex)
                {
                    _logger.LogError(
                        ex,
                        "PPM generation failed. Run {RunId}, Item {ItemId}",
                        run.Id,
                        itemId);

                    await RecordFailureAsync(
                        run.Id,
                        itemId,
                        tenantId,
                        ex);
                }
            }

            await FinalizeRunAsync(run.Id, tenantId);

            return await GetHistoryByIdAsync(run.Id);
        }

        // ==========================================
        // Process One Visit
        // ==========================================

        private async Task ProcessItemAsync(
            int runId,
            int itemId,
            int year,
            int month,
            int tenantId,
            int userId)
        {
            await _unitOfWork.ExecutePPMTransactionAsync(
                async () =>
                {
                    var item = await _unitOfWork
                        .PMGenerationRunRepository
                        .GetItemAsync(runId, itemId, tenantId);

                    if (item == null)
                    {
                        throw new InvalidOperationException(
                            "Generation history item not found.");
                    }

                    if (item.Outcome != "Pending")
                    {
                        return item.Id;
                    }

                    // Include cancelled and soft-deleted jobs.
                    var existingJob = await _unitOfWork
                        .PMVisitRepository
                        .GetGeneratedJobAsync(
                            item.PMVisitId,
                            tenantId);

                    if (existingJob != null)
                    {
                        SetJobResult(
                            item,
                            existingJob,
                            "AlreadyGenerated",
                            "This visit has already generated a job.");

                        return item.Id;
                    }

                    var visit = await _unitOfWork
                        .PMVisitRepository
                        .GetVisitAsync(item.PMVisitId, tenantId);

                    if (visit == null)
                    {
                        item.Outcome = "Skipped";
                        item.Message =
                            "The planned visit is no longer available.";

                        return item.Id;
                    }

                    if (visit.PlannedDate.Year != year ||
                        visit.PlannedDate.Month != month)
                    {
                        item.Outcome = "Skipped";
                        item.Message =
                            "The planned visit has moved to another month.";

                        return item.Id;
                    }

                    var eligibility = CheckEligibility(
                        visit,
                        tenantId);

                    if (eligibility.Outcome != "Ready")
                    {
                        item.Outcome = eligibility.Outcome;
                        item.Message = eligibility.Message;

                        if (visit.Job != null)
                        {
                            item.JobId = visit.Job.Id;
                            item.JobExternalId = visit.Job.ExternalId;
                        }

                        return item.Id;
                    }

                    var line = visit.PMLine;
                    var contract = line.ClientContract;

                    var jobSubType = await ValidateJobSubTypeAsync(
                        line.JobSubTypeId,
                        tenantId);

                    var assetIds = await GetValidatedAssetIdsAsync(
                        line,
                        contract.ClientId,
                        tenantId);

                    var expectedSheets = await GetExpectedSheetsAsync(
                        assetIds,
                        jobSubType.Id,
                        tenantId);

                    var jobDescription = line.Description;

                    if (!string.IsNullOrWhiteSpace(line.Comments))
                    {
                        jobDescription +=
                            Environment.NewLine +
                            Environment.NewLine +
                            line.Comments;
                    }

                    // Prepare the normal JobDto.
                    var jobDto = new JobDto
                    {
                        TenantId = tenantId,
                        ClientId = contract.ClientId,

                        JobTypeId = jobSubType.JobTypeId,
                        JobSubTypeId = line.JobSubTypeId,

                        Description = jobDescription,
                        EstimatedDuration = visit.EstimatedDuration,
                        CustomerPO = contract.PONumber,

                        JobStatusId = (int)JobStatusEnum.OPEN,
                        JobPriorityId = (int)JobPriorityEnum.MEDIUM,

                        LeadEngineerId = null,
                        EngineerIds = null,

                        JobDate = null,
                        ScheduleDateEnd = null,

                        CreatedByUserId = userId,

                        IsActive = true,

                        JobIssues = new List<JobIssueDto>
                    {
                        new JobIssueDto
                        {
                            Description = line.Description,

                            AssetIds = assetIds,

                            AssetId = assetIds.Count == 1
                                ? assetIds[0]
                                : (int?)null,

                            JobIssuePriority = "None",

                            JobSessionId = null,
                            AssignedEngId = null,

                            Resolution = null,
                            Resolved = false,

                            CreatedOn = "admin",
                            ModifiedDate = DateTime.Now,

                            IsActive = true
                        }
                    }
                    };

                    // Reuse the existing job creation process.
                    var job = await _jobService.AddAsync(jobDto);

                    if (job == null || job.Id <= 0)
                    {
                        throw new InvalidOperationException(
                            "The job could not be created.");
                    }

                    // Save any pending job-related changes.
                    // The outer PPM transaction remains open.
                    await _unitOfWork.CommitAsync();

                    // Verify that the existing JobService has
                    // created the expected issue, assets and sheets.
                    await ValidateGeneratedJobAsync(
                        job.Id,
                        tenantId,
                        assetIds,
                        expectedSheets);

                    // Permanently link the job to its planned visit.
                    job.PMVisitId = visit.Id;
                    visit.Job = job;

                    // Store generation audit and commercial values.
                    visit.GeneratedAt = DateTimeOffset.UtcNow;
                    visit.GeneratedByUserId = userId;
                    visit.PONumber = contract.PONumber;
                    visit.AmountPerVisit = line.AmountPerVisit;

                    // Refresh the history snapshot using the values
                    // that were actually used for generation.
                    item.ContractRef = contract.ContractRef;
                    item.ClientName = contract.Client?.Name;
                    item.Description = line.Description;
                    item.PlannedDate = visit.PlannedDate;
                    item.EstimatedDuration = visit.EstimatedDuration;

                    SetJobResult(
                        item,
                        job,
                        "Created",
                        "Job generated successfully.");

                    // The transaction wrapper commits the Job,
                    // PM Visit and history result together.
                    return item.Id;
                });
        }

        // ==========================================
        // Check Visit Eligibility
        // ==========================================

        private static (string Outcome, string? Message)
            CheckEligibility(
                PMVisit visit,
                int tenantId)
        {
            if (visit.TenantId != tenantId)
            {
                return ("Skipped", "Invalid tenant.");
            }

            if (visit.Job != null)
            {
                return (
                    "AlreadyGenerated",
                    "This visit has already generated a job.");
            }

            if (visit.GeneratedAt.HasValue)
            {
                return (
                    "Failed",
                    "Generation history exists but the job link is missing.");
            }

            if (!visit.IsActive || visit.IsDeleted)
            {
                return ("Skipped", "The visit is inactive.");
            }

            var line = visit.PMLine;

            if (line == null ||
                line.TenantId != tenantId ||
                line.IsDeleted ||
                !line.IsActive)
            {
                return (
                    "Skipped",
                    "The maintenance line is inactive or invalid.");
            }

            var contract = line.ClientContract;

            if (contract == null ||
                contract.TenantId != tenantId ||
                contract.IsDeleted ||
                !contract.IsActive)
            {
                return (
                    "Skipped",
                    "The contract is inactive or invalid.");
            }

            if (contract.Client == null ||
                contract.Client.TenantId != tenantId ||
                contract.Client.IsDeleted ||
                !contract.Client.IsActive)
            {
                return ("Skipped", "The client is inactive or invalid.");
            }

            if (!PMVisitPlanner.IsWithinContract(
                    visit.PlannedDate,
                    contract))
            {
                return (
                    "Skipped",
                    "The planned date is outside the contract dates.");
            }

            if (visit.EstimatedDuration <= 0)
            {
                return ("Failed", "Invalid estimated duration.");
            }

            return ("Ready", null);
        }

        // ==========================================
        // Extend Planned Visits
        // ==========================================

        private async Task PreparePlanningPeriodAsync(
            int tenantId,
            int userId,
            DateOnly throughDate)
        {
            var lineIds = await _unitOfWork.PMLineRepository
                .GetPlanningLineIdsAsync(
                    tenantId,
                    throughDate);

            foreach (var lineId in lineIds)
            {
                await _unitOfWork.ExecutePPMTransactionAsync(
                    async () =>
                    {
                        var line = await _unitOfWork.PMLineRepository
                            .GetLineAsync(lineId, tenantId);

                        if (line == null || !line.IsActive)
                        {
                            return lineId;
                        }

                        var contract = await _unitOfWork
                            .ClientContractRepository
                            .GetContractAsync(
                                line.ClientContractId,
                                tenantId);

                        if (contract == null ||
                            !contract.IsActive ||
                            contract.Client == null ||
                            !contract.Client.IsActive ||
                            contract.Client.IsDeleted)
                        {
                            return lineId;
                        }

                        var existingVisits = await _unitOfWork
                            .PMVisitRepository
                            .GetAllOccurrencesAsync(
                                line.Id,
                                tenantId);

                        var planningEndDate =
                            PMVisitPlanner.GetPlanningEndDate(
                                line,
                                contract);

                        if (throughDate > planningEndDate)
                        {
                            planningEndDate = throughDate;
                        }

                        PMVisitPlanner.ReconcileVisits(
                            line,
                            contract,
                            existingVisits,
                            planningEndDate,
                            userId);

                        return lineId;
                    });
            }
        }

        // ==========================================
        // Validate Job Subtype
        // ==========================================

        private async Task<JobSubType> ValidateJobSubTypeAsync(
            int jobSubTypeId,
            int tenantId)
        {
            var subType = (await _unitOfWork
                .JobSubTypeRepository
                .Where(x =>
                    x.Id == jobSubTypeId &&
                    x.TenantId == tenantId &&
                    x.IsActive &&
                    !x.IsDeleted))
                .FirstOrDefault();

            if (subType == null)
            {
                throw new InvalidOperationException(
                    "The selected job subtype is inactive or invalid.");
            }

            var jobType = (await _unitOfWork
                .JobTypeRepository
                .Where(x =>
                    x.Id == subType.JobTypeId &&
                    x.TenantId == tenantId &&
                    x.IsActive &&
                    !x.IsDeleted))
                .FirstOrDefault();

            if (jobType == null)
            {
                throw new InvalidOperationException(
                    "The selected job type is inactive or invalid.");
            }

            return subType;
        }

        // ==========================================
        // Validate PM Line Assets
        // ==========================================

        private async Task<List<int>> GetValidatedAssetIdsAsync(
            PMLine line,
            int clientId,
            int tenantId)
        {
            var links = await _unitOfWork.PMLineRepository
                .GetAssetLinksAsync(line.Id, tenantId);

            var assetIds = links
                .Where(x => x.IsActive && !x.IsDeleted)
                .Select(x => x.AssetId)
                .Distinct()
                .ToList();

            if (assetIds.Count == 0)
            {
                return assetIds;
            }

            var assets = await _unitOfWork.AssetRepository
                .Where(x =>
                    assetIds.Contains(x.Id) &&
                    x.TenantId == tenantId &&
                    x.ClientId == clientId &&
                    x.IsActive &&
                    !x.IsDeleted);

            var validIds = assets
                .Select(x => x.Id)
                .ToHashSet();

            if (assetIds.Any(x => !validIds.Contains(x)))
            {
                throw new InvalidOperationException(
                    "One or more PM Line assets are inactive, " +
                    "invalid or no longer belong to the client.");
            }

            return assetIds;
        }

        // ==========================================
        // Expected Maintenance Sheets
        // ==========================================

        private async Task<HashSet<(
            int? AssetId,
            int MaintenanceSheetId)>> GetExpectedSheetsAsync(
                List<int> assetIds,
                int jobSubTypeId,
                int tenantId)
        {
            var result = new HashSet<(
                int? AssetId,
                int MaintenanceSheetId)>();

            if (assetIds.Count > 0)
            {
                var assets = await _unitOfWork.AssetRepository
                    .Where(x =>
                        x.TenantId == tenantId &&
                        assetIds.Contains(x.Id));

                foreach (var asset in assets)
                {
                    int? assetTypeId = asset.AssetTypeId;

                    if (!assetTypeId.HasValue ||
                        assetTypeId.Value <= 0)
                    {
                        throw new InvalidOperationException(
                            "An associated asset has no valid asset type.");
                    }

                    var sheets = await _msAssetTypeService
                        .GetMSsByAssetTypeId(assetTypeId.Value);

                    foreach (var sheet in sheets)
                    {
                      await ValidateSheetTemplateAsync(sheet, tenantId);

                        result.Add((asset.Id, sheet.Id));
                    }
                }
            }

            // General sheets associated with the job subtype.
            var subtypeSheets = await _msJobSubtypeService
                .GetMSsByJobSubtypeId(jobSubTypeId);

            foreach (var sheet in subtypeSheets)
            {
               await ValidateSheetTemplateAsync(sheet, tenantId);

                result.Add((null, sheet.Id));
            }

            return result;
        }

        private async Task ValidateSheetTemplateAsync(
    MaintenanceSheet sheet,
    int tenantId)
        {
            if (sheet == null || sheet.Id <= 0)
            {
                throw new InvalidOperationException(
                    "A configured maintenance sheet is invalid.");
            }

            var maintenanceSheet = (await _unitOfWork.MSRepository
                .Where(x =>
                    x.Id == sheet.Id &&
                    x.TenantId == tenantId &&
                    x.IsActive &&
                    !x.IsDeleted))
                .FirstOrDefault();

            if (maintenanceSheet == null)
            {
                throw new InvalidOperationException(
                    $"Maintenance sheet '{sheet.Name}' is inactive, " +
                    "deleted or does not belong to the current tenant.");
            }
        }

        // ==========================================
        // Verify Created Job
        // ==========================================

        private async Task ValidateGeneratedJobAsync(
            int jobId,
            int tenantId,
            List<int> expectedAssetIds,
            HashSet<(int? AssetId, int MaintenanceSheetId)>
                expectedSheets)
        {
            var issues = (await _unitOfWork.IssueRepository
                .Where(x =>
                    x.JobId == jobId &&
                    x.IsActive &&
                    !x.IsDeleted))
                .ToList();

            if (issues.Count != 1)
            {
                throw new InvalidOperationException(
                    "The generated job must contain exactly one issue.");
            }

            var issue = issues[0];

            if (issue.JobSessionId != null ||
                !string.IsNullOrEmpty(issue.Resolution))
            {
                throw new InvalidOperationException(
                    "The generated issue contains unexpected " +
                    "session or resolution information.");
            }

            var actualAssetIds = await _unitOfWork
                .PMVisitRepository
                .GetJobIssueAssetIdsAsync(
                    issue.Id,
                    tenantId);

            if (!expectedAssetIds.ToHashSet()
                    .SetEquals(actualAssetIds))
            {
                throw new InvalidOperationException(
                    "The job issue assets were not created correctly.");
            }

            var jobSheets = (await _unitOfWork.JobMSRepsitory
                .Where(x =>
                    x.JobId == jobId &&
                    x.TenantId == tenantId &&
                    x.IsActive &&
                    !x.IsDeleted))
                .ToList();

            var actualSheets = jobSheets
                .Select(x => (
                    x.AssetId,
                    x.MaintenanceSheetId))
                .ToList();

            if (actualSheets.Count !=
                actualSheets.Distinct().Count())
            {
                throw new InvalidOperationException(
                    "Duplicate maintenance sheets were created.");
            }

            if (!expectedSheets.SetEquals(actualSheets))
            {
                throw new InvalidOperationException(
                    "The expected maintenance sheets were not " +
                    "created correctly.");
            }
        }

        // ==========================================
        // History Item
        // ==========================================

        private static PMGenerationRunItem CreateHistoryItem(
            PMVisit visit,
            int tenantId,
            int userId)
        {
            var line = visit.PMLine;
            var contract = line.ClientContract;

            return new PMGenerationRunItem
            {
                TenantId = tenantId,
                PMGenerationRunId = 0,
                PMVisitId = visit.Id,

                PMLineId = line.Id,
                PMLineExternalId = line.ExternalId,
                ClientContractId = contract.Id,

                VisitExternalId = visit.ExternalId,

                ContractRef = contract.ContractRef,
                Description = line.Description,

                ClientName =
                    contract.Client?.TenantId == tenantId
                        ? contract.Client.Name
                        : null,

                PlannedDate = visit.PlannedDate,
                EstimatedDuration = visit.EstimatedDuration,

                Outcome = "Pending",

                CreatedAt = DateTimeOffset.UtcNow,
                CreatedByUserId = userId,

                IsActive = true,
                IsDeleted = false
            };
        }

        private static void SetJobResult(
            PMGenerationRunItem item,
            Job job,
            string outcome,
            string message)
        {
            item.JobId = job.Id;
            item.JobExternalId = job.ExternalId;
            item.Outcome = outcome;
            item.Message = message;
        }

        // ==========================================
        // Failure Recovery
        // ==========================================

        private async Task RecordFailureAsync(
            int runId,
            int itemId,
            int tenantId,
            Exception exception)
        {
            await _unitOfWork.ExecutePPMTransactionAsync(
                async () =>
                {
                    var item = await _unitOfWork
                        .PMGenerationRunRepository
                        .GetItemAsync(runId, itemId, tenantId);

                    if (item == null)
                    {
                        throw new InvalidOperationException(
                            "Generation history item not found.");
                    }

                    // The transaction may have actually committed
                    // before a connection error was reported.
                    if (item.Outcome != "Pending")
                    {
                        return item.Id;
                    }

                    var existingJob = await _unitOfWork
                        .PMVisitRepository
                        .GetGeneratedJobAsync(
                            item.PMVisitId,
                            tenantId);

                    if (existingJob != null)
                    {
                        SetJobResult(
                            item,
                            existingJob,
                            "AlreadyGenerated",
                            "The visit already has a generated job.");
                    }
                    else
                    {
                        item.Outcome = "Failed";

                        // Avoid exposing database or internal errors.
                        item.Message =
                            exception is ArgumentException ||
                            (exception is InvalidOperationException &&
                             exception.InnerException == null)
                                ? exception.Message
                                : "Job generation failed. Contact support.";
                    }

                    return item.Id;
                });
        }

        // ==========================================
        // Finalize Run
        // ==========================================

        private async Task FinalizeRunAsync(
            int runId,
            int tenantId)
        {
            await _unitOfWork.ExecutePPMTransactionAsync(
                async () =>
                {
                    var run = await _unitOfWork
                        .PMGenerationRunRepository
                        .GetRunAsync(runId, tenantId, true);

                    if (run == null)
                    {
                        throw new KeyNotFoundException(
                            "Generation run not found.");
                    }

                    run.TotalVisits = run.Items.Count;

                    run.CreatedCount = run.Items.Count(
                        x => x.Outcome == "Created");

                    run.AlreadyGeneratedCount = run.Items.Count(
                        x => x.Outcome == "AlreadyGenerated");

                    run.SkippedCount = run.Items.Count(
                        x => x.Outcome == "Skipped");

                    run.FailedCount = run.Items.Count(
                        x => x.Outcome == "Failed");

                    if (run.Items.Any(x => x.Outcome == "Pending"))
                    {
                        run.Status = "Incomplete";
                    }
                    else
                    {
                        run.Status = run.FailedCount > 0
                            ? "CompletedWithErrors"
                            : "Completed";

                        run.CompletedAt = DateTimeOffset.UtcNow;
                    }

                    return run.Id;
                });
        }

        // ==========================================
        // Generation History
        // ==========================================

        public async Task<List<PMGenerationRunDto>> GetHistoryAsync(
            int? year = null,
            int? month = null)
        {
            var user = GetCurrentTenantUser();

            if ((month.HasValue &&
                 (month.Value < 1 || month.Value > 12)) ||
                (year.HasValue &&
                 (year.Value < 1 || year.Value > 9998)))
            {
                throw new ArgumentException(
                    "Invalid history period.");
            }

            var runs = await _unitOfWork
                .PMGenerationRunRepository
                .GetHistoryAsync(
                    user.TenantId,
                    year,
                    month);

            return _mapper.Map<List<PMGenerationRunDto>>(runs);
        }

        public async Task<PMGenerationRunDto> GetHistoryByIdAsync(
            int id)
        {
            var user = GetCurrentTenantUser();

            var run = await _unitOfWork
                .PMGenerationRunRepository
                .GetRunAsync(
                    id,
                    user.TenantId);

            if (run == null)
            {
                throw new KeyNotFoundException(
                    "Generation run not found.");
            }

            return _mapper.Map<PMGenerationRunDto>(run);
        }

        // ==========================================
        // Helpers
        // ==========================================

        private static (DateOnly Start, DateOnly EndExclusive)
            GetPeriod(int year, int month)
        {
            if (year < 1 || year > 9998 ||
                month < 1 || month > 12)
            {
                throw new ArgumentException(
                    "Invalid generation month or year.");
            }

            var start = new DateOnly(year, month, 1);

            return (start, start.AddMonths(1));
        }

        private (int TenantId, int UserId)
            GetCurrentTenantUser()
        {
            var user = _currentUserService.GetCurrentUser();

            if (user == null ||
                !user.TenantId.HasValue ||
                user.TenantId.Value <= 0)
            {
                throw new UnauthorizedAccessException(
                    "Current user is not associated with a tenant.");
            }

            int? userId = user.UserId;

            if (!userId.HasValue || userId.Value <= 0)
            {
                throw new UnauthorizedAccessException(
                    "Invalid current user.");
            }

            return (
                user.TenantId.Value,
                userId.Value);
        }
    }
}