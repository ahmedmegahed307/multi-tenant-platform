using AutoMapper;
using ClosedXML.Excel;
using Microsoft.EntityFrameworkCore;
using MultiTenantPlatform.Application.IServices;
using System.ComponentModel.Design;
using System.Globalization;
using MultiTenantPlatform.Domain.Repositories;
using MultiTenantPlatform.Domain.UnitOfWork;
using MultiTenantPlatform.Domain.Models.Entities;
using MultiTenantPlatform.Domain.Enums;
using MultiTenantPlatform.Application.DTOs;

namespace MultiTenantPlatform.Application.Services
{
    public class JobService : Service<Job, JobDto>, IJobService
    {
        public readonly IUnitOfWork _unitOfWork;
        private readonly IJobRepository _repository;
        private readonly IMapper _mapper;
        private readonly IMSAssetTypeService _msAssetTypeService;
        private readonly IMSJobSubtypeService _msJobSubtypeService;
        private readonly IJobMSService _jobMSService;
        private readonly ICurrentUserService _currentUserService;
        public JobService(IUnitOfWork unitOfWork,
                        IJobRepository repository,
                        IMapper mapper,
                        IMSAssetTypeService msAssetTypeService,
                        IMSJobSubtypeService msJobSubtypeService,
                        IJobMSService jobMSService,
                        ICurrentUserService currentUserService)
                           : base(unitOfWork, repository, mapper)
        {
            _unitOfWork = unitOfWork;
            _repository = repository;
            _mapper = mapper;
            _msAssetTypeService = msAssetTypeService;
            _msJobSubtypeService = msJobSubtypeService;
            _jobMSService = jobMSService;
            _currentUserService = currentUserService;
        }


        public async Task<Job> AddAsync(JobDto jobDto)
        {
            var allJobsForCurrentCompany = await _unitOfWork.JobRepository.Where(j => j.CompanyId == jobDto.CompanyId);
            jobDto.ExternalId = allJobsForCurrentCompany.Count() + 1;
            var externalIds = jobDto.LinkedJobExternalIds?
                .Distinct()
                .ToList() ?? new List<int>();

            var linkedJobs = (await _unitOfWork.JobRepository.Where(
                j => externalIds.Contains(j.ExternalId ?? 0) &&
                     j.CompanyId == jobDto.CompanyId
            )).ToList();

            var invalidIds = externalIds
                .Except(linkedJobs.Select(j => j.ExternalId ?? 0))
                .ToList();

            if (invalidIds.Any())
            {
                throw new ArgumentException(
                    $"Invalid linked job IDs: {string.Join(", ", invalidIds)}"
                );
            }

            // Store actual database IDs
            jobDto.LinkedJobIds = linkedJobs
                .Select(j => j.Id)
                .ToList();
            var job = _mapper.Map<Job>(jobDto);
            job.JobIssues = null;
            job.Company = null;
            job.CompanyId = jobDto.CompanyId;
            var createdJob = await _unitOfWork.JobRepository.AddAsync(job);
            await _unitOfWork.CommitAsync();
            var jobSubType = createdJob?.JobSubTypeId != null ? await _unitOfWork.JobSubTypeRepository.GetByIdAsync((int)createdJob?.JobSubTypeId) : null;


            // **Add Maintenance Sheets only if job has NO assigned engineers (Open Job)**
            if (jobDto.LeadEngineerId == null && jobDto.EngineerIds == null)
            {
                var createdIssues = new List<JobIssue>();

                foreach (var issueDto in jobDto.JobIssues)
                {
                    var issue = _mapper.Map<JobIssue>(issueDto);

                    issue.JobId = createdJob.Id;
                    issue.JobSessionId = null;

                    var assetIds = issueDto.AssetIds
                        ?? (issueDto.AssetId is int assetId && assetId > 0
                            ? new List<int> { assetId }
                            : new List<int>());

                    await JobIssueAssetHelper.SetAssetsAsync(
                        _unitOfWork,
                        createdJob,
                        issue,
                        assetIds);

                    createdIssues.Add(issue);
                }

                await _unitOfWork.IssueRepository.AddRangeAsync(createdIssues);
                await _unitOfWork.CommitAsync();

                foreach (var issue in createdIssues)
                {
                    await _jobMSService.AddMaintenanceSheets(issue, createdJob, jobSubType);
                }
            }
            // **Handle Assigned Jobs**
            if (jobDto.LeadEngineerId != null || jobDto.EngineerIds != null)
            {
                if (jobDto.LeadEngineerId.HasValue)
                {
                    await CreateJobSessionWithIssues(createdJob, jobDto, jobSubType, jobDto.LeadEngineerId.Value);
                }

                if (jobDto.EngineerIds != null)
                {
                    foreach (var engId in jobDto.EngineerIds)
                    {
                        await CreateJobSessionWithIssues(createdJob, jobDto, jobSubType, (int)engId);
                    }
                }
            }


            return createdJob;
        }
        public async Task UpdateAsync(JobDto jobDto)
        {
            var jobDB = await _unitOfWork.JobRepository.GetByIdAsync(jobDto.Id, "JobSessions,JobIssues.JobIssueAssets,JobMSs.MSDatas");
            var oldClientId = jobDB.ClientId;
            if (oldClientId != jobDto.ClientId)
            {
                var hasAssetMaintenanceData = jobDB.JobMSs.Any(ms =>
                    ms.AssetId != null &&
                    (ms.IsCompleted == true || ms.MSDatas.Any()));

                if (hasAssetMaintenanceData)
                {
                    throw new InvalidOperationException(
                        "The client cannot be changed because " +
                        "asset maintenance sheet data already exists.");
                }
            }
            jobDB.ModifiedDate = DateTime.Now;
            jobDB.ClientId = jobDto.ClientId;
            jobDB.ContactId = jobDto.ContactId;
            jobDB.JobTypeId = jobDto.JobTypeId;
            jobDB.JobSubTypeId = jobDto.JobSubTypeId;
            jobDB.JobPriorityId = jobDto.JobPriorityId;
            jobDB.TechComments = jobDto.TechComments;
            jobDB.ScheduleDateEnd = jobDto.ScheduleDateEnd;
            jobDB.EstimatedDuration = jobDto.EstimatedDuration;
            jobDB.CustomerPO = jobDto.CustomerPO;

            // Closing delay can only be edited when the job is Resolved
            if (jobDB.JobStatusId == (int)JobStatusEnum.RESOLVED)
            {
                if (jobDto.JobClosingDelayId.HasValue)
                {
                    var closingDelay = (await _unitOfWork
                        .JobClosingDelayRepository.Where(
                            x => x.Id == jobDto.JobClosingDelayId.Value &&
                                 x.CompanyId == jobDB.CompanyId &&
                                 x.IsActive
                        )).FirstOrDefault();

                    if (closingDelay == null)
                    {
                        throw new ArgumentException(
                            "Invalid or inactive closing delay reason."
                        );
                    }
                }

                jobDB.JobClosingDelayId = jobDto.JobClosingDelayId;
            }
            else if (jobDto.JobClosingDelayId != jobDB.JobClosingDelayId)
            {
                throw new ArgumentException(
                    "Closing delay can only be updated for Resolved jobs."
                );
            }
            // Update linked jobs
            if (jobDto.LinkedJobExternalIds != null)
            {
                var externalIds = jobDto.LinkedJobExternalIds
                    .Distinct()
                    .ToList();

                var linkedJobs = (await _unitOfWork.JobRepository.Where(
                    j => j.CompanyId == jobDB.CompanyId &&
                         j.ExternalId.HasValue &&
                         externalIds.Contains(j.ExternalId.Value)
                )).ToList();

                // Validate external IDs
                var invalidIds = externalIds
                    .Except(linkedJobs.Select(j => j.ExternalId!.Value))
                    .ToList();

                if (invalidIds.Any())
                {
                    throw new ArgumentException(
                        $"Invalid linked job IDs: {string.Join(", ", invalidIds)}"
                    );
                }

                // Prevent linking a job to itself
                if (linkedJobs.Any(j => j.Id == jobDB.Id))
                {
                    throw new ArgumentException("A job cannot be linked to itself.");
                }

                // Store actual database IDs
                jobDB.LinkedJobIds = linkedJobs
                    .Select(j => j.Id)
                    .ToList();
            }
            if (oldClientId != jobDto.ClientId)
            {
                foreach (var jobIssue in jobDB.JobIssues)
                {
                    foreach (var issueAsset in jobIssue.JobIssueAssets)
                    {
                        issueAsset.IsActive = false;
                        issueAsset.IsDeleted = true;
                    }

                    // Temporary backward compatibility
                    jobIssue.AssetId = null;
                    jobIssue.Asset = null;
                }

                // Remove asset-specific maintenance sheets.
                foreach (var jobMS in jobDB.JobMSs
                    .Where(ms => ms.AssetId != null))
                {
                    jobMS.IsActive = false;
                    jobMS.IsDeleted = true;
                }
            }
            //loop over sessions and update the schedule date if it is not null
            if (jobDto.ScheduleDateEnd != null)
            {
                foreach (var jobSession in jobDB.JobSessions)
                {
                    jobSession.ScheduleDate = jobDto.ScheduleDateEnd;
                }
            }
            await _unitOfWork.CommitAsync();
        }

        public async Task<Job> LogJobFromVisitAsync(User currentUser, Job logJob, JobActionSourceEnum source)
        {

            return await _unitOfWork.JobRepository.LogJobFromVisitAsync(currentUser, logJob, (int)source);

        }

        public async Task<Job> UpdateJobStatusAsync(int jobId, JobStatusDto dto)
        {
            var executionStrategy = _unitOfWork.CreateExecutionStrategy();

            return await executionStrategy.ExecuteAsync(async () =>
            {
                await using (var transaction = await _unitOfWork.BeginTransactionAsync())
                {
                    var job = await _repository.GetByIdAsync(jobId, "JobSessions,JobIssues.JobIssueAssets");

                    switch (Convert.ToInt64(dto.Status))
                    {
                        case (int)JobStatusEnum.REOPEN:
                            ReOpenJob(job);
                            break;
                        case (int)JobStatusEnum.ASSIGNED:
                            await AssignJobAsync(job, dto.LeadEngineerId!.Value, dto.AssistantEngineersIds, dto.ScheduleDate);
                            break;
                        case (int)JobStatusEnum.REASSIGNED:
                            await ReAssignJobAsync(job);
                            break;
                        case (int)JobStatusEnum.RESOLVED:
                            ResolveJob(job);
                            break;
                        case (int)JobStatusEnum.CANCELLED:
                            CancelJob(job, dto.CancelReason!);
                            break;
                        default:
                            break;
                    }

                    job.JobStatusId = dto.Id;
                    if (dto.ScheduleDate != null)
                    {

                        foreach (var jobSession in job.JobSessions)
                        {
                            jobSession.ScheduleDate = job.ScheduleDateEnd;
                        }
                    }

                    await _unitOfWork.CommitAsync();

                    return job;
                }
            });
        }

        private void ResolveJob(Job job)
        {
            foreach (var session in job.JobSessions)
            {
                session.JobSessionStatusId = (int)JobSessionStatusEnum.FINISHED;
            }
        }

        private async Task AssignJobAsync(Job job, int leadEngineerId, List<int>? assistantEngineerIds, DateTime? scheduleDate)
        {
            try
            {
                var existingAssistantEngineers = job.JobSessions
                    .Where(s => s.EngineerAssignedId.HasValue && s.EngineerAssignedId != job.LeadEngineerId && !s.IsDeleted)
                    .Select(s => s.EngineerAssignedId.Value)
                    .ToList();

                var previousEngineerSessions = job.JobSessions
                    .Where(s => s.EngineerAssignedId == job.LeadEngineerId || existingAssistantEngineers.Contains(s.EngineerAssignedId ?? 0))
                    .ToList();

                if (!job.LeadEngineerId.HasValue) // Assign Lead Engineer if not assigned
                {
                    job.LeadEngineerId = leadEngineerId;
                    var leadSession = new JobSession
                    {
                        ClientId = job.ClientId,
                        CreatedAt = DateTime.Now,
                        IsActive = true,
                        IsDeleted = false,
                        JobId = job.Id,
                        IsTraveling = false,
                        IsWorking = false,
                        ScheduleDate = DateTime.Now,
                        JobSessionStatusId = (int)JobSessionStatusEnum.NotStarted,
                        EngineerAssignedId = leadEngineerId
                    };

                    await _unitOfWork.JobSessionRepository.AddAsync(leadSession);
                    await _unitOfWork.CommitAsync();

                    foreach (var issue in job.JobIssues)
                    {
                        issue.JobSessionId = leadSession.Id;
                        issue.AssignedEngId = leadEngineerId;
                    }
                }
                else // Lead Engineer is already assigned
                {
                    var previousLeadEngineerSessions = job.JobSessions
                        .Where(s => s.EngineerAssignedId == job.LeadEngineerId || s.EngineerAssignedId == leadEngineerId)
                        .ToList();

                    // Deactivate old sessions for Lead Engineer & Assistants
                    foreach (var session in previousLeadEngineerSessions)
                    {
                        session.IsActive = false;
                        session.IsDeleted = true;
                        session.JobSessionStatusId = (int)JobSessionStatusEnum.CANCELLED;
                        session.EngineerAssignedId = null;
                    }

                    // Create new session for Lead Engineer
                    var newLeadSession = new JobSession
                    {
                        ClientId = job.ClientId,
                        CreatedAt = DateTime.Now,
                        IsActive = true,
                        IsDeleted = false,
                        JobId = job.Id,
                        IsTraveling = false,
                        IsWorking = false,
                        ScheduleDate = DateTime.Now,
                        JobSessionStatusId = (int)JobSessionStatusEnum.NotStarted,
                        EngineerAssignedId = leadEngineerId
                    };
                    await _unitOfWork.JobSessionRepository.AddAsync(newLeadSession);
                    await _unitOfWork.CommitAsync();

                    foreach (var issue in job.JobIssues)
                    {
                        if (issue.AssignedEngId == job.LeadEngineerId)
                        {
                            issue.JobSessionId = newLeadSession.Id;
                            issue.AssignedEngId = leadEngineerId;
                        }
                        else if (issue.AssignedEngId == leadEngineerId)
                        {
                            issue.IsActive = false;
                            issue.IsDeleted = true;
                            issue.JobSessionId = null;
                            issue.AssignedEngId = null;
                        }
                    }

                    job.LeadEngineerId = leadEngineerId;
                }

                // **Handle Assistant Engineers**
                var newAssistantSessions = new List<JobSession>();
                var newIssues = new List<JobIssue>();

                var allAssistantSessions = await _unitOfWork.JobSessionRepository.Where(s => s.JobId == job.Id);
                var removedAssistants = existingAssistantEngineers.Except(assistantEngineerIds ?? new List<int>()).ToList();
                var newAssistants = (assistantEngineerIds ?? new List<int>()).Except(existingAssistantEngineers).ToList();

                // **Step 1: Reactivate Previously Removed Assistant Engineers Instead of Creating New Sessions**
                foreach (var assistantId in newAssistants)
                {
                    var existingSession = allAssistantSessions
                        .FirstOrDefault(s => s.EngineerAssignedId == assistantId && s.IsDeleted);

                    if (existingSession != null)
                    {
                        // **Reactivating old session instead of creating new**
                        existingSession.IsActive = true;
                        existingSession.IsDeleted = false;
                        existingSession.JobSessionStatusId = (int)JobSessionStatusEnum.NotStarted;
                        _unitOfWork.JobSessionRepository.Update(existingSession);
                    }
                    else
                    {
                        // **Creating a new session for new assistants**
                        var newAssistantSession = new JobSession
                        {
                            ClientId = job.ClientId,
                            CreatedAt = DateTime.Now,
                            IsActive = true,
                            IsDeleted = false,
                            JobId = job.Id,
                            IsTraveling = false,
                            IsWorking = false,
                            ScheduleDate = DateTime.Now,
                            JobSessionStatusId = (int)JobSessionStatusEnum.NotStarted,
                            EngineerAssignedId = assistantId
                        };

                        newAssistantSessions.Add(newAssistantSession);
                    }
                }

                if (newAssistantSessions.Any())
                {
                    await _unitOfWork.JobSessionRepository.AddRangeAsync(newAssistantSessions);
                }

                await _unitOfWork.CommitAsync();

                // **Step 2: Assign Issues to Reactivated & New Assistant Engineers**
                foreach (var session in allAssistantSessions.Where(s => !s.IsDeleted))
                {
                    var sessionId = session.Id;
                    var assignedEngId = session.EngineerAssignedId ?? 0;

                    var existingIssues = job.JobIssues
                        .Where(issue => issue.AssignedEngId == job.LeadEngineerId)
                        .ToList();

                    foreach (var existingIssue in existingIssues)
                    {
                        var assetIds = existingIssue.JobIssueAssets
                            .Where(a => a.IsActive && !a.IsDeleted)
                            .Select(a => a.AssetId)
                            .ToHashSet();

                        var existingAssistantIssue = job.JobIssues
                            .FirstOrDefault(i =>
                                i.AssignedEngId == assignedEngId &&
                                assetIds.SetEquals(
                                    i.JobIssueAssets
                                        .Where(a => a.IsActive && !a.IsDeleted)
                                        .Select(a => a.AssetId)));

                        if (existingAssistantIssue == null)
                        {
                            var newIssue = new JobIssue
                            {
                                JobId = job.Id,
                                JobSessionId = sessionId,
                                Description = existingIssue.Description,
                                ModifiedDate = DateTime.Now,
                                Resolved = 0,
                                Resolution = null,
                                Duration = null,
                                CreatedOn = existingIssue.CreatedOn,
                                JobIssuePriority = existingIssue.JobIssuePriority,
                                AssignedEngId = assignedEngId
                            };

                            // Copy asset associations
                            foreach (var assetId in assetIds)
                            {
                                newIssue.JobIssueAssets.Add(new JobIssueAsset
                                {
                                    CompanyId = job.CompanyId,
                                    AssetId = assetId,
                                    IsActive = true,
                                    IsDeleted = false
                                });
                            }

                            // Temporary backward compatibility
                            newIssue.AssetId = assetIds.Count == 1
                                ? assetIds.First()
                                : null;

                            newIssues.Add(newIssue);
                        }
                    }
                }

                if (newIssues.Any())
                {
                    await _unitOfWork.IssueRepository.AddRangeAsync(newIssues);
                }

                // **Step 3: Remove Assistant Engineers Who Were Unassigned**
                foreach (var assistantId in removedAssistants)
                {
                    var sessionToRemove = allAssistantSessions.FirstOrDefault(s => s.EngineerAssignedId == assistantId);

                    if (sessionToRemove != null)
                    {
                        sessionToRemove.IsActive = false;
                        sessionToRemove.IsDeleted = true;
                        sessionToRemove.JobSessionStatusId = (int)JobSessionStatusEnum.CANCELLED;
                    }

                    var issuesToRemove = job.JobIssues
                        .Where(i => i.AssignedEngId == assistantId)
                        .ToList();

                    foreach (var issue in issuesToRemove)
                    {
                        issue.IsActive = false;
                        issue.IsDeleted = true;
                        issue.JobSessionId = null;
                        issue.AssignedEngId = null;
                    }
                }
                job.ScheduleDateEnd = scheduleDate;
                await _unitOfWork.CommitAsync();
            }
            catch (Exception ex)
            {
                throw new Exception($"Error while assigning job: {ex.Message}", ex);
            }
        }






        private async Task ReAssignJobAsync(Job job)
        {

            var newSesions = new List<JobSession>();

            var sessionsRelatedEngineers = job.JobSessions.Select(s => s.EngineerAssignedId).Distinct().ToList();

            foreach (var eng in sessionsRelatedEngineers)
            {
                var newSession = new JobSession
                {
                    Id = 0,
                    ClientId = job.ClientId,
                    CreatedAt = DateTime.Now,
                    IsActive = true,
                    IsDeleted = false,
                    JobId = job.Id,
                    IsTraveling = false,
                    IsWorking = false,
                    ScheduleDate = DateTime.Now,
                    JobSessionStatusId = (int)JobSessionStatusEnum.NotStarted,
                    EngineerAssignedId = eng
                };
                newSesions.Add(newSession);
            }
            await _unitOfWork.JobSessionRepository.AddRangeAsync(newSesions);

        }
        private void ReOpenJob(Job job)
        {
            job.LeadEngineerId = null;
            foreach (var session in job.JobSessions)
            {
                session.IsActive = false;
                session.IsDeleted = true;
                session.JobSessionStatusId = (int)JobSessionStatusEnum.CANCELLED;
                session.EngineerAssignedId = null;
            }
            foreach (var issue in job.JobIssues)
            {
                issue.JobSessionId = null;
                issue.AssignedEngId = null;
            }
        }

        private void CancelJob(Job job, string cancelReason)
        {
            job.CancelReason = cancelReason;
            foreach (var session in job.JobSessions)
            {
                session.IsActive = false;
                session.IsDeleted = true;
                session.JobSessionStatusId = (int)JobSessionStatusEnum.CANCELLED;
                session.EngineerAssignedId = null;
            }
            foreach (var issue in job.JobIssues)
            {
                issue.JobSessionId = null;
                issue.AssignedEngId = null;
            }
        }

        public async Task<Job> UpdateJobScheduleDate(int jobId, DateTime? scheduleDateEnd, int? ModifiedByUserId)
        {
            var job = await _repository.GetByIdAsync(jobId);
            job.ScheduleDateEnd = scheduleDateEnd;
            job.ModifiedDate = DateTime.Now;
            await _unitOfWork.CommitAsync();
            return job;
        }

        public async Task<(int, IReadOnlyList<JobDto>)> GetAllJobsPagedAsync(bool isActive, int companyId, string keyword, string statusIds, int page, int size)
        {
            var jobs = await _repository.GetAllJobPagedAsync(isActive, companyId, keyword, statusIds, page, size);

            return (jobs.Item1, _mapper.Map<IReadOnlyList<JobDto>>(jobs.Item2));
        }

        public async Task<IReadOnlyList<JobDto>> GetAllJobsAsync(bool isActive, int companyId, string keyword, string statusIds)
        {
            var jobs = await _repository.GetAllJobAsync(isActive, companyId, keyword, statusIds);

            return _mapper.Map<IReadOnlyList<JobDto>>(jobs);
        }

        public async Task<IEnumerable<JobDto>> GetAllJobsByClientIdAsync(int clientId, int? jobStatusId)
        {

            var jobs = await _unitOfWork.JobRepository.GetAllJobsByClientIdAsync(clientId, jobStatusId);
            return _mapper.Map<IEnumerable<JobDto>>(jobs);
        }


        public async Task<Dictionary<JobStatusEnum, int>> GetJobCountsByStatusAsync(int companyId)
        {
            var jobCounts = await _unitOfWork.JobRepository.GetJobCountsByStatusAsync(companyId);
            return jobCounts.ToDictionary(j => (JobStatusEnum)j.Key, j => j.Value);
        }




        //automate jobs
        public async Task CloseAllOpenJobs()
        {
            var allJobs = await GetAllAsync();
            foreach (var job in allJobs)
            {
                if (job.JobStatusId == (int)JobStatusEnum.OPEN || job.JobStatusId == (int)JobStatusEnum.ASSIGNED || job.JobStatusId == (int)JobStatusEnum.PENDING)
                {
                    await UpdateJobStatusAsync(job.Id, new JobStatusDto
                    {
                        Id = 4,
                        CancelReason = "Job Resolved Automatically",
                        LeadEngineerId = null
                    });
                    await _unitOfWork.JobActionRepository.AddAsync(_mapper.Map<JobAction>(new JobActionDto
                    {
                        ActionDate = DateTime.Now,
                        ClientId = job.ClientId,
                        Comments = "Job Resolved Automatically",
                        CreatedByUserId = 2,
                        JobActionTypeId = 4,
                        JobId = job.Id,
                    }));

                }
            }
        }

        public async Task CreateMultipleJobs(List<JobDto> jobCreateDtos)
        {
            List<JobDto> jobDtos = await GenerateNewJobs();

            foreach (var dto in jobDtos)
            {
                var createdJob = await AddAsync(dto);

                if (dto.JobIssues != null && dto.JobIssues.Count > 0)
                {
                    var issues = _mapper.Map<ICollection<JobIssue>>(dto.JobIssues);

                    foreach (var issueDto in issues)
                    {
                        issueDto.JobId = createdJob.Id;
                        issueDto.IsActive = true;
                        await _unitOfWork.IssueRepository.AddAsync(_mapper.Map<JobIssue>(issueDto));
                    }
                }
            }
        }



        public async Task<JobDto> GetDetails(int jobId, int? companyId)
        {
            var job = await _unitOfWork.JobRepository.GetDetails(jobId, companyId);
            // All directly and indirectly connected jobs
            var linkedJobs = await GetAllLinkedJobsAsync(
                job.Id,
                job.CompanyId
            );

            // Keep the original direct links separately
            var directLinkedIds = (job.LinkedJobIds ?? new List<int>())
                .ToHashSet();

            var directLinkedJobs = linkedJobs
                .Where(j => directLinkedIds.Contains(j.Id))
                .ToList();
            var jobDto = new JobDto
            {
                Id = job.Id,
                CompanyId = job.CompanyId,
                ExternalId = job.ExternalId,
                ScheduleDateEnd = job.ScheduleDateEnd,
                TechComments = job.TechComments,
                EstimatedDuration = job.EstimatedDuration,
                CustomerPO = job.CustomerPO,
                JobPriority = _mapper.Map<JobPriorityDto>(job.JobPriority),
                Contact = _mapper.Map<ContactDto>(job.Contact),
                Client = job?.Client == null ? null : new ClientDto { Id = job.Client.Id, Name = job.Client.Name, AddressLine1 = job.Client.AddressLine1, AddressLine2 = job.Client.AddressLine2, City = job.Client.City },
                JobStatus = job?.JobStatus == null ? null : new JobStatusDto { Id = job.JobStatus.Id, Status = job.JobStatus.Status },
                JobType = job?.JobType == null ? null : new JobTypeDto { Id = job.JobType.Id, Name = job.JobType.Name },
                JobSubType = job?.JobSubType == null ? null : new JobSubTypeDto { Id = job.JobSubType.Id, Name = job.JobSubType.Name },
                JobSessions = _mapper.Map<List<JobSessionDto>>(job?.JobSessions),
                LeadEngineer = job?.LeadEngineer == null ? null : new UserDto
                {
                    Id = job.LeadEngineer.Id,
                    FirstName = job.LeadEngineer.FirstName,
                    LastName = job.LeadEngineer.LastName,
                    FullName = job.LeadEngineer.FullName,
                    Email = job.LeadEngineer.Email
                },
                EngineerSignature = job?.EngineerSignature,
                EngineerNameOnSignature = job?.EngineerNameOnSignature,
                ClientSignature = job?.ClientSignature,
                ClientNameOnSignature = job?.ClientNameOnSignature,
                LinkedJobIds = directLinkedJobs
                    .Select(j => j.Id)
                    .ToList(),

                LinkedJobExternalIds = directLinkedJobs
                    .Where(j => j.ExternalId.HasValue)
                    .Select(j => j.ExternalId.Value)
                    .ToList(),

                // Includes both direct and indirect linked jobs
                LinkedJobs = linkedJobs,
                JobClosingDelayId = job.JobClosingDelayId,
                PMVisitId = job.PMVisitId,
                JobClosingDelay = job.JobClosingDelay == null
                ? null
                : new JobClosingDelayDto
                {
                    Id = job.JobClosingDelay.Id,
                    Reason = job.JobClosingDelay.Reason,
                    CompanyId = job.JobClosingDelay.CompanyId,
                    IsActive = job.JobClosingDelay.IsActive
                },

            };
            return jobDto;
        }

        public async Task<JobDto> GetWorkDocketDetails(int jobId)
        {
            var job = await _unitOfWork.JobRepository.GetWorkDocketDetails(jobId);
            var jobDto = new JobDto
            {
                Id = job.Id,
                ExternalId = job.ExternalId,
                CompanyId = job.CompanyId,
                EngineerSignature = job?.EngineerSignature,
                EngineerNameOnSignature = job?.EngineerNameOnSignature,
                ClientSignature = job?.ClientSignature,
                ClientNameOnSignature = job?.ClientNameOnSignature,
                Client = new ClientDto
                {
                    Id = job.Client.Id,
                    Name = job.Client.Name,
                    PrimaryContactEmail = job.Client.PrimaryContactEmail,
                    PrimaryContactPhone = job.Client.PrimaryContactPhone,
                    AddressLine1 = job.Client.AddressLine1,
                    AddressLine2 = job.Client.AddressLine2,
                    City = job.Client.City,
                    PostCode = job.Client.PostCode,
                },
                JobType = job?.JobType == null ? null : new JobTypeDto { Name = job.JobType.Name },
                JobSubType = job?.JobSubType == null ? null : new JobSubTypeDto { Name = job.JobSubType.Name },
                JobIssues = _mapper.Map<List<JobIssueDto>>(job?.JobIssues),
                JobParts = _mapper.Map<List<JobPartDto>>(job?.JobParts),
                JobSessions = _mapper.Map<List<JobSessionDto>>(job?.JobSessions),
                CustomerPO = job?.CustomerPO
            };
            return jobDto;
        }
        public async Task<JobDto> GetServiceReportDetails(int jobId)
        {
            var job = await _unitOfWork.JobRepository.GetServiceReportDetails(jobId);
            var jobDto = new JobDto
            {
                Id = job.Id,
                ExternalId = job.ExternalId,
                CompanyId = job.CompanyId,
                CompanyTermsAndConditions = job.Company.TermsAndConditions,
                Client = new ClientDto
                {
                    Id = job.Client.Id,
                    Name = job.Client.Name,
                    PrimaryContactEmail = job.Client.PrimaryContactEmail,
                    PrimaryContactPhone = job.Client.PrimaryContactPhone,
                    AddressLine1 = job.Client.AddressLine1,
                    AddressLine2 = job.Client.AddressLine2,
                    City = job.Client.City,
                    PostCode = job.Client.PostCode,
                },
                JobType = job?.JobType == null ? null : new JobTypeDto { Name = job.JobType.Name },
                JobSubType = job?.JobSubType == null ? null : new JobSubTypeDto { Name = job.JobSubType.Name },
                JobIssues = _mapper.Map<List<JobIssueDto>>(job?.JobIssues),
                JobParts = _mapper.Map<List<JobPartDto>>(job?.JobParts),
                JobSessions = _mapper.Map<List<JobSessionDto>>(job?.JobSessions),
                JobMSs = _mapper.Map<List<JobMSDto>>(job?.JobMSs),
                JobAttachments = _mapper.Map<List<JobAttachmentDto>>(job?.JobAttachments),
                LeadEngineer = _mapper.Map<UserDto>(job?.LeadEngineer),
                EngineerSignature = job?.EngineerSignature,
                EngineerNameOnSignature = job?.EngineerNameOnSignature,
                ClientSignature = job?.ClientSignature,
                ClientNameOnSignature = job?.ClientNameOnSignature,
                CustomerPO = job?.CustomerPO

            };
            return jobDto;
        }
        public Task<JobDto> GetSignature(int jobId)
        {
            throw new NotImplementedException();
        }
        public async Task<IReadOnlyList<SLABreachDto>> GetSLABreachMonitorAsync(
    int take = 10)
        {
            var currentUser = _currentUserService.GetCurrentUser();

            if (currentUser.CompanyId == null)
                throw new UnauthorizedAccessException(
                    "Current user is not associated with a company.");

            int companyId = currentUser.CompanyId.Value;

            take = Math.Clamp(take, 1, 50);

            // 1. Get unfinished jobs
            var jobs = await _repository.GetSLAMonitorCandidatesAsync(companyId);

            // 2. Get company SLA settings
            var slas = await _unitOfWork.SLARepository.Where(s =>
                s.CompanyId == companyId &&
                s.IsActive &&
                !s.IsDeleted &&
                s.CompletionTimeTarget.HasValue &&
                s.CompletionTimeTarget.Value > 0
            );

            // 3. Match SLA by priority name
            var slaLookup = slas
                .GroupBy(s => s.Priority.Trim(), StringComparer.OrdinalIgnoreCase)
                .ToDictionary(
                    g => g.Key,
                    g => g.First().CompletionTimeTarget!.Value,
                    StringComparer.OrdinalIgnoreCase
                );

            var timeZone = TimeZoneInfo.FindSystemTimeZoneById("Europe/London");
            var now = DateTimeOffset.UtcNow;

            var result = new List<SLABreachDto>();

            foreach (var job in jobs)
            {
                var priority = job.JobPriority?.Name?.Trim();

                if (string.IsNullOrEmpty(priority))
                    continue;

                // Skip None, disabled SLAs, and unmatched priorities
                if (!slaLookup.TryGetValue(priority, out int targetMinutes))
                    continue;

                // 4. Calculate deadline using business hours
                var deadline = AddWorkingMinutes(
                    job.CreatedAt,
                    targetMinutes,
                    timeZone
                );

                // 5. Determine whether the deadline has passed
                bool isBreached = now > deadline;

                // Calendar minutes until/after the calculated deadline
                int remainingMinutes = isBreached
                    ? -(int)Math.Ceiling((now - deadline).TotalMinutes)
                    : (int)Math.Ceiling((deadline - now).TotalMinutes);

                result.Add(new SLABreachDto
                {
                    Id = job.Id,
                    ExternalId = job.ExternalId,
                    Client = job.Client?.Name,
                    Engineer = job.LeadEngineer?.FullName,
                    Priority = priority,
                    LoggedAt = job.CreatedAt,
                    DeadlineAt = deadline,
                    CompletionTimeTarget = targetMinutes,
                    RemainingMinutes = remainingMinutes,
                    IsBreached = isBreached
                });
            }

            // Breached jobs first, then jobs closest to deadline
            return result
                .OrderByDescending(x => x.IsBreached)
                .ThenBy(x => x.RemainingMinutes)
                .Take(take)
                .ToList();
        }

        public async Task<JobImportResultDto> ImportJobsAsync(Stream stream)
        {
            var result = new JobImportResultDto();

            var currentUser = _currentUserService.GetCurrentUser();
            if (currentUser.CompanyId == null)
                throw new InvalidOperationException("Current user is not associated with a company.");

            var companyId = currentUser.CompanyId.Value;

            using var workbook = new XLWorkbook(stream);
            var worksheet = workbook.Worksheet(1);
            var rows = worksheet.RowsUsed().Skip(1).ToList();
            result.TotalRows = rows.Count;

            // ------------------------------------------------------------
            // 1. Load parents and existing sites. Sites are Client records.
            // ------------------------------------------------------------
            var allClients = (await _unitOfWork.ClientRepository
                .GetAllAsync(companyId: companyId)).ToList();

            var parents = allClients
                .Where(c => c.ParentClientId == null)
                .ToList();

            var parentsByCode = parents
                .Where(c => !string.IsNullOrWhiteSpace(c.Code))
                .GroupBy(c => c.Code!.Trim(), StringComparer.OrdinalIgnoreCase)
                .ToDictionary(g => g.Key, g => g.First(), StringComparer.OrdinalIgnoreCase);

            var sitesByParentAndName = new Dictionary<string, Client>(StringComparer.OrdinalIgnoreCase);
            static string SiteKey(int parentId, string siteName) =>
                $"{parentId}|{siteName.Trim()}";

            foreach (var site in allClients.Where(c => c.ParentClientId.HasValue &&
                                                       !string.IsNullOrWhiteSpace(c.Name)))
            {
                sitesByParentAndName.TryAdd(
                    SiteKey(site.ParentClientId!.Value, site.Name), site);
            }

            var parentByRowNumber = new Dictionary<int, Client>();
            var rowValidationErrors = new Dictionary<int, string>();
            var newSitesCount = 0;

            // ------------------------------------------------------------
            // 2. PHASE ONE: Resolve each parent and create missing sites.
            //    The site is in Excel column 15 (Client Site Name).
            // ------------------------------------------------------------
            foreach (var row in rows)
            {
                var clientCode = row.Cell(3).GetString().Trim();
                var clientName = row.Cell(4).GetString().Trim();
                var siteName = row.Cell(15).GetString().Trim();

                Client? parent = null;

                if (!string.IsNullOrWhiteSpace(clientCode))
                    parentsByCode.TryGetValue(clientCode, out parent);

                if (parent == null && !string.IsNullOrWhiteSpace(clientName))
                {
                    parent = parents.FirstOrDefault(c =>
                        c.Name.Trim().Equals(clientName, StringComparison.OrdinalIgnoreCase));
                }

                if (parent == null)
                {
                    rowValidationErrors[row.RowNumber()] =
                        $"Parent client not found. Code: '{clientCode}', Name: '{clientName}'.";
                    continue;
                }

                parentByRowNumber[row.RowNumber()] = parent;

                if (string.IsNullOrWhiteSpace(siteName))
                    continue; // The job will go against the parent client.

                var key = SiteKey(parent.Id, siteName);
                if (sitesByParentAndName.ContainsKey(key))
                    continue; // Existing site, or already staged from another row.

                var site = new Client
                {
                    Name = siteName,
                    ParentClientId = parent.Id,
                    CompanyId = companyId,
                    // Code intentionally left null: the Excel has no site code.
                    AddressLine1 = row.Cell(9).GetString().Trim(),
                    AddressLine2 = row.Cell(10).GetString().Trim(),
                    City = row.Cell(11).GetString().Trim(),
                    PostCode = row.Cell(12).GetString().Trim(),
                    IsActive = true,
                    IsDeleted = false,
                    CreatedAt = DateTimeOffset.UtcNow
                };

                await _unitOfWork.ClientRepository.AddAsync(site);
                sitesByParentAndName.Add(key, site);
                newSitesCount++;
            }

            // One SaveChanges for all newly created sites.
            if (newSitesCount > 0)
                await _unitOfWork.CommitAsync();

            var validRows = rows
                .Where(row => !rowValidationErrors.ContainsKey(row.RowNumber()))
                .ToList();

            // ------------------------------------------------------------
            // 3. PHASE TWO: Create missing job types, then one subtype with
            //    exactly the same name as each Excel job type.
            // ------------------------------------------------------------
            var jobTypes = (await _unitOfWork.JobTypeRepository
                .GetAllAsync(companyId: companyId)).ToList();

            var jobTypesByName = jobTypes
                .Where(t => !string.IsNullOrWhiteSpace(t.Name))
                .GroupBy(t => t.Name.Trim(), StringComparer.OrdinalIgnoreCase)
                .ToDictionary(g => g.Key, g => g.First(), StringComparer.OrdinalIgnoreCase);

            var excelJobTypeNames = validRows
                .Select(row => row.Cell(5).GetString().Trim())
                .Where(name => !string.IsNullOrWhiteSpace(name))
                .Distinct(StringComparer.OrdinalIgnoreCase)
                .ToList();

            var newJobTypesCount = 0;
            foreach (var typeName in excelJobTypeNames)
            {
                if (jobTypesByName.ContainsKey(typeName))
                    continue;

                var jobType = new JobType
                {
                    Name = typeName,
                    CompanyId = companyId,
                    IsActive = true,
                    IsDeleted = false,
                    CreatedAt = DateTimeOffset.UtcNow
                };

                await _unitOfWork.JobTypeRepository.AddAsync(jobType);
                jobTypesByName.Add(typeName, jobType);
                newJobTypesCount++;
            }

            // New type Ids must exist before creating their subtypes.
            if (newJobTypesCount > 0)
                await _unitOfWork.CommitAsync();

            var jobSubTypes = (await _unitOfWork.JobSubTypeRepository
                .GetAllAsync(companyId: companyId)).ToList();

            // Keyed by Excel JobType name because one matching subtype is
            // required per JobType for this import.
            var subTypesByJobTypeName = new Dictionary<string, JobSubType>(
                StringComparer.OrdinalIgnoreCase);

            var newSubTypesCount = 0;
            foreach (var typeName in excelJobTypeNames)
            {
                var jobType = jobTypesByName[typeName];

                var subType = jobSubTypes.FirstOrDefault(s =>
                    s.JobTypeId == jobType.Id &&
                    s.Name.Trim().Equals(typeName, StringComparison.OrdinalIgnoreCase));

                if (subType == null)
                {
                    subType = new JobSubType
                    {
                        Name = typeName,
                        JobTypeId = jobType.Id,
                        CompanyId = companyId,
                        IsActive = true,
                        IsDeleted = false,
                        CreatedAt = DateTimeOffset.UtcNow
                    };

                    await _unitOfWork.JobSubTypeRepository.AddAsync(subType);
                    newSubTypesCount++;
                }

                subTypesByJobTypeName[typeName] = subType;
            }

            if (newSubTypesCount > 0)
                await _unitOfWork.CommitAsync();

            // ------------------------------------------------------------
            // 4. PHASE THREE: Resolve or create engineers, as before.
            // ------------------------------------------------------------
            var engineers = (await _unitOfWork.UserRepository
                .GetAllAsync(companyId: companyId))
                .Where(u => u.UserRoleId == (int)UserRoleEnum.Engineer)
                .ToList();

            var engineersByName = engineers
                .Where(u => !string.IsNullOrWhiteSpace(u.FullName))
                .GroupBy(u => u.FullName!.Trim(), StringComparer.OrdinalIgnoreCase)
                .ToDictionary(g => g.Key, g => g.First(), StringComparer.OrdinalIgnoreCase);

            var newEngineersCount = 0;
            foreach (var engineerName in validRows
                .Select(row => row.Cell(25).GetString().Trim())
                .Where(name => !string.IsNullOrWhiteSpace(name))
                .Distinct(StringComparer.OrdinalIgnoreCase))
            {
                if (engineersByName.ContainsKey(engineerName))
                    continue;

                var nameParts = engineerName.Split(' ', StringSplitOptions.RemoveEmptyEntries);
                var engineer = new User
                {
                    CompanyId = companyId,
                    FirstName = nameParts.FirstOrDefault() ?? engineerName,
                    LastName = nameParts.Length > 1
                        ? string.Join(" ", nameParts.Skip(1))
                        : "Engineer",
                    FullName = engineerName,
                    Email = GenerateEngineerEmail(engineerName),
                    // Kept from your existing importer. Replace with your real
                    // secure user-provisioning/password-hashing process.
                    PasswordHash = "test",
                    UserRoleId = (int)UserRoleEnum.Engineer,
                    IsActive = true,
                    IsConfirmed = true,
                    IsFirstLogin = true
                };

                await _unitOfWork.UserRepository.AddAsync(engineer);
                engineersByName.Add(engineerName, engineer);
                newEngineersCount++;
            }

            if (newEngineersCount > 0)
                await _unitOfWork.CommitAsync();

            // ------------------------------------------------------------
            // 5. PHASE FOUR: Create jobs linked to the SITE if specified,
            //    otherwise to the parent CLIENT. Job + issue are saved in
            //    a SINGLE CommitAsync per row (one EF SaveChanges transaction).
            // ------------------------------------------------------------
            var existingJobs = (await _unitOfWork.JobRepository
                .GetAllAsync(companyId: companyId)).ToList();

            var nextExternalId = existingJobs
                .Where(j => j.ExternalId.HasValue)
                .Select(j => j.ExternalId!.Value)
                .DefaultIfEmpty(0)
                .Max() + 1;

            foreach (var row in rows)
            {
                var rowNumber = row.RowNumber();

                if (rowValidationErrors.TryGetValue(rowNumber, out var parentError))
                {
                    result.FailedCount++;
                    result.Errors.Add(new JobImportErrorDto
                    {
                        RowNumber = rowNumber,
                        ClientName = row.Cell(4).GetString().Trim(),
                        Error = parentError
                    });
                    continue;
                }

                try
                {
                    var parent = parentByRowNumber[rowNumber];
                    var siteName = row.Cell(15).GetString().Trim();
                    var targetClient = string.IsNullOrWhiteSpace(siteName)
                        ? parent
                        : sitesByParentAndName[SiteKey(parent.Id, siteName)];

                    var typeName = row.Cell(5).GetString().Trim();
                    JobType? jobType = null;
                    JobSubType? jobSubType = null;
                    if (!string.IsNullOrWhiteSpace(typeName))
                    {
                        jobType = jobTypesByName[typeName];
                        jobSubType = subTypesByJobTypeName[typeName];
                    }

                    var priorityName = row.Cell(6).GetString().Trim();
                    var priorityId = (int)JobPriorityEnum.MEDIUM;
                    if (priorityName.Equals("Low", StringComparison.OrdinalIgnoreCase))
                        priorityId = (int)JobPriorityEnum.LOW;
                    else if (priorityName.Equals("High", StringComparison.OrdinalIgnoreCase))
                        priorityId = (int)JobPriorityEnum.HIGH;

                    var engineerName = row.Cell(25).GetString().Trim();
                    User? engineer = null;
                    if (!string.IsNullOrWhiteSpace(engineerName))
                        engineer = engineersByName[engineerName];

                    var description = row.Cell(7).GetString().Trim();
                    var instruction = row.Cell(8).GetString().Trim();
                    var street1 = row.Cell(9).GetString().Trim();
                    var street2 = row.Cell(10).GetString().Trim();
                    var suburb = row.Cell(11).GetString().Trim();
                    var postCode = row.Cell(12).GetString().Trim();
                    var state = row.Cell(13).GetString().Trim();
                    var country = row.Cell(14).GetString().Trim();
                    var contactName = row.Cell(16).GetString().Trim();
                    var notes = row.Cell(26).GetString().Trim();
                    var completionNotes = row.Cell(27).GetString().Trim();

                    var jobDate = GetExcelDateTime(row.Cell(21), row.Cell(22));
                    var scheduleDateEnd = GetExcelDateTime(row.Cell(23), row.Cell(24));
                    var addressParts = new[] { street1, street2, suburb, state, postCode, country }
                        .Where(part => !string.IsNullOrWhiteSpace(part));

                    var job = new Job
                    {
                        CompanyId = companyId,
                        ExternalId = nextExternalId,
                        ClientId = targetClient.Id, // site Id if site name was present
                        JobStatusId = engineer != null
                            ? (int)JobStatusEnum.ASSIGNED
                            : (int)JobStatusEnum.OPEN,
                        JobTypeId = jobType?.Id,
                        JobSubTypeId = jobSubType?.Id,
                        JobPriorityId = priorityId,
                        JobDate = jobDate,
                        ScheduleDateEnd = scheduleDateEnd,
                        LeadEngineerId = engineer?.Id,
                        Description = description,
                        Instruction = instruction,
                        JobContact = contactName,
                        JobAddress = string.Join(", ", addressParts),
                        TechComments = notes,
                        NotifyClient = false,
                        CashOnDelivery = false,
                        IsGenerated = false,
                        CreatedAt = DateTimeOffset.UtcNow,
                        CreatedByUserId = currentUser.UserId,
                        IsActive = true,
                        IsDeleted = false
                    };

                    var jobIssue = new JobIssue
                    {
                        Job = job,
                        Description = description,
                        Resolution = completionNotes,
                        CreatedOn = "admin",
                        IsActive = true,
                        IsDeleted = false,
                        ModifiedDate = DateTime.UtcNow
                    };

                    await _unitOfWork.JobRepository.AddAsync(job);
                    await _unitOfWork.IssueRepository.AddAsync(jobIssue);

                    // Don't split this into two commits. EF saves both atomically.
                    await _unitOfWork.CommitAsync();
                    nextExternalId++;
                    result.SuccessCount++;
                }
                catch (Exception ex)
                {
                    result.FailedCount++;
                    result.Errors.Add(new JobImportErrorDto
                    {
                        RowNumber = rowNumber,
                        ClientName = row.Cell(4).GetString().Trim(),
                        Error = ex.Message
                    });
                }
            }

            return result;
        }


        private DateTime? GetExcelDateTime(IXLCell dateCell, IXLCell timeCell)
        {
            DateTime date;

            // 1. Parse date
            if (dateCell.DataType == XLDataType.DateTime)
            {
                date = dateCell.GetDateTime().Date;
            }
            else if (!DateTime.TryParse(
                dateCell.GetString().Trim(),
                System.Globalization.CultureInfo.InvariantCulture,
                System.Globalization.DateTimeStyles.None,
                out date))
            {
                return null;
            }

            date = date.Date;

            // 2. Parse time
            if (timeCell.DataType == XLDataType.DateTime)
            {
                return date.Add(timeCell.GetDateTime().TimeOfDay);
            }

            if (timeCell.DataType == XLDataType.TimeSpan)
            {
                return date.Add(timeCell.GetTimeSpan());
            }

            var timeString = timeCell.GetString().Trim();

            if (string.IsNullOrWhiteSpace(timeString))
            {
                return date;
            }

            // Handles "8:00 AM", "6:00 PM", "14:30", etc.
            if (DateTime.TryParse(
                timeString,
                System.Globalization.CultureInfo.InvariantCulture,
                System.Globalization.DateTimeStyles.NoCurrentDateDefault,
                out var parsedTime))
            {
                return date.Add(parsedTime.TimeOfDay);
            }

            // Handles duration-style times
            if (TimeSpan.TryParse(
                timeString,
                System.Globalization.CultureInfo.InvariantCulture,
                out var parsedTimeSpan))
            {
                return date.Add(parsedTimeSpan);
            }

            throw new FormatException(
                $"Invalid Excel time '{timeString}' at cell {timeCell.Address}.");
        }
        private string GenerateEngineerEmail(string fullName)
        {
            var normalizedName = new string(
                fullName
                    .Trim()
                    .ToLowerInvariant()
                    .Where(c => char.IsLetterOrDigit(c) || c == ' ')
                    .ToArray());

            normalizedName = string.Join(
                "-",
                normalizedName
                    .Split(
                        ' ',
                        StringSplitOptions.RemoveEmptyEntries));

            return $"test-{normalizedName}@gmail.com";
        }
        private async Task CreateJobSessionWithIssues(
    Job createdJob,
    JobDto jobCreateDto,
    JobSubType jobSubType,
    int engineerId)
        {
            var jobSession = new JobSession
            {
                ClientId = jobCreateDto.ClientId,
                CreatedAt = DateTime.Now,
                CreatedByUserId = jobCreateDto.CreatedByUserId,
                IsActive = true,
                IsDeleted = false,
                JobId = createdJob.Id,
                IsTraveling = false,
                IsWorking = false,
                ScheduleDate = jobCreateDto.ScheduleDateEnd,
                JobSessionStatusId = (int)JobSessionStatusEnum.NotStarted,
                EngineerAssignedId = engineerId
            };

            var createdSession = await _unitOfWork
                .JobSessionRepository.AddAsync(jobSession);

            await _unitOfWork.CommitAsync();

            foreach (var issueDto in jobCreateDto.JobIssues)
            {
                var issue = _mapper.Map<JobIssue>(issueDto);

                issue.Id = 0;
                issue.JobId = createdJob.Id;
                issue.IsActive = true;
                issue.JobSessionId = createdSession.Id;
                issue.AssignedEngId = engineerId;

                // Support multiple assets and legacy single asset
                var assetIds = issueDto.AssetIds
                    ?? (issueDto.AssetId is int assetId && assetId > 0
                        ? new List<int> { assetId }
                        : new List<int>());

                await JobIssueAssetHelper.SetAssetsAsync(
                    _unitOfWork,
                    createdJob,
                    issue,
                    assetIds);

                var createdIssue = await _unitOfWork
                    .IssueRepository.AddAsync(issue);

                await _unitOfWork.CommitAsync();

                await _jobMSService.AddMaintenanceSheets(
                    createdIssue, createdJob, jobSubType);
            }
        }

       
        private async Task<List<JobDto>> GenerateNewJobs()
        {
            List<JobDto> generatedJobs = new List<JobDto>();

            var companies = await _unitOfWork.CompanyRepository.GetAllAsync();
            List<int> jobPriorities = new List<int> { 1, 2, 3 };
            List<int> jobStatuses = new List<int> { 1, 2 };
            List<string> jobIssuePriorities = new List<string> { "Low", "Medium", "High" };
            List<string> jobDescriptions = new List<string> {
                "Urgent: The alarm system in the Acme London Office is experiencing malfunctions. The alarm triggers randomly,requires immediate attention.",
                "Smart Home Integration at Globex Corp - We need assistance with the installation of smart home devices and integration into our main office infrastructure.",
                "Fire Safety Planning Consultation - We require expert consultation to design and implement effective fire safety measures at Nova HQ.",
                "Critical System Malfunctions - We are facing issues with our critical systems at the main office. Immediate troubleshooting is needed.",
                "Camera System Monitoring Setup - Set up monitoring for our camera system at the NovaTech Center.",
                "Fire Alarm Maintenance - Maintenance required for our fire alarm system at the GlobalTech Office.",
                "Alarm System Installation - Install a new alarm system at our main headquarters.",
                "Energy Efficiency Consulting - We need consultation to improve energy efficiency at Silverline House.",
                "CCTV Image Troubleshooting - Resolve issues with CCTV image quality at Sunrise HQ.",
                "Electrical Wiring Maintenance - Maintenance required for electrical wiring at the main office.",
                "Fire System Upgrade - Upgrade the fire system at Eco House.",
                "Emergency Exit Routes Design - Design effective emergency exit routes for the main office.",
                "Electrical Outage Troubleshooting - Resolve issues with electrical outages at TechWave HQ.",
                "Energy Consumption Monitoring - Set up monitoring for energy consumption at Pacific HQ.",
                "Generator Maintenance - Maintenance required for the generator at Vista Center."
            };
            List<string> techComments = new List<string> {
                "Random triggers in Acme London alarm. Urgent software check needed.",
                "Globex Corp seeks help for smart home device integration.",
                "Nova HQ needs expert fire safety plan consultation.",
                "Critical systems malfunction at main office. Immediate troubleshooting.",
                "Set up camera system monitoring at NovaTech Center.",
                "Fire alarm maintenance needed at GlobalTech Office.",
                "Install new alarm system at main headquarters.",
                "Consultation needed for energy efficiency at Silverline House.",
                "Resolve CCTV image issues at Sunrise HQ.",
                "Emergency exit route design for main office safety."
            };
            List<string> jobIssueDescriptions = new List<string> {
                "Acme London Office alarm triggers randomly - urgent attention required.",
                "Globex Corp seeks assistance with smart home device integration.",
                "Expert consultation needed for fire safety at Nova HQ.",
                "Critical systems malfunction at main office - immediate troubleshooting.",
                "Set up camera system monitoring at NovaTech Center.",
                "Fire alarm maintenance required at GlobalTech Office.",
                "Install new alarm system at main headquarters.",
                "Consultation needed for energy efficiency at Silverline House.",
                "Resolve CCTV image issues at Sunrise HQ.",
                "Emergency exit route design for main office safety."
            };
            List<int> estimationDurations = new List<int> { 0, 60, 120 };

            foreach (var company in companies)
            {
                var clients = await _unitOfWork.ClientRepository.GetAllAsync(isActive: true, companyId: company.Id);
                int jobsPerSite = clients.Count() < 10 ? 4 : 1;


                for (int i = 0; i < jobsPerSite; i++)
                {
                    if (clients.Any())
                    {
                        var jobSubTypes = await _unitOfWork.JobSubTypeRepository.GetAllAsync(companyId: company.Id);
                        var contacts = await _unitOfWork.ContactRepository.GetAllAsync(companyId: company.Id);
                        var products = await _unitOfWork.ProductRepository.GetAllAsync(companyId: company.Id);
                        var engineers = await _unitOfWork.UserRepository.GetEngineers(true, company.Id);

                        foreach (var client in clients)
                        {
                            var assets = await _unitOfWork.AssetRepository.GetAllByClientId(client.Id, company.Id);

                            int tempContactId = 0;
                            int tempJobStatusId = 1;
                            int? tempEngineerId = null;
                            int tempSubTypeId = 0;
                            int? tempJobTypeId = 0;
                            int tempJobPriority = 1;
                            string tempJobIssuePriority = "Low";
                            int tempEstimationDuration = 0;
                            int tempAssetId = 0;
                            int tempProductId = 0;
                            string tempDescription = "";
                            string tempComment = "";
                            string tempJobIssueDesc = "";

                            if (contacts.Any())
                            {
                                var randomContact = contacts.ElementAt(new Random().Next(contacts.Count()));
                                tempContactId = randomContact.Id;
                            }

                            if (engineers.Any())
                            {
                                var randomJobStatus = jobStatuses.ElementAt(new Random().Next(jobStatuses.Count()));
                                tempJobStatusId = randomJobStatus;

                                if (tempJobStatusId == 2)
                                {
                                    var randomEng = engineers.ElementAt(new Random().Next(engineers.Count()));
                                    tempEngineerId = randomEng.Id;
                                }
                            }

                            var randomJobSubType = jobSubTypes.ElementAt(new Random().Next(jobSubTypes.Count()));
                            tempSubTypeId = randomJobSubType.Id;
                            tempJobTypeId = randomJobSubType.JobTypeId;

                            tempJobPriority = jobPriorities.ElementAt(new Random().Next(jobPriorities.Count()));

                            if (assets.Any())
                            {
                                var randomAsset = assets.ElementAt(new Random().Next(assets.Count()));
                                tempAssetId = randomAsset.Id;
                            }

                            if (products.Any())
                            {
                                var randomPart = products.ElementAt(new Random().Next(products.Count()));
                                tempProductId = randomPart.Id;
                            }
                            tempJobIssuePriority = jobIssuePriorities.ElementAt(new Random().Next(jobIssuePriorities.Count()));
                            tempJobIssueDesc = jobIssueDescriptions.ElementAt(new Random().Next(jobIssueDescriptions.Count()));

                            tempEstimationDuration = estimationDurations.ElementAt(new Random().Next(estimationDurations.Count()));

                            tempDescription = jobDescriptions.ElementAt(new Random().Next(jobDescriptions.Count()));
                            tempComment = techComments.ElementAt(new Random().Next(techComments.Count()));

                            List<JobIssueDto> generatedJobIssue = new List<JobIssueDto>();
                            List<JobPartDto> generatedJobPart = new List<JobPartDto>();

                            var jobIssueCreateDto = new JobIssueDto
                            {
                                IsActive = true,
                                Description = tempJobIssueDesc,
                                AssetId = tempAssetId,
                                ModifiedDate = DateTime.Now,
                                Resolved = false,
                                CreatedOn = "autoTask",
                                JobIssuePriority = tempJobIssuePriority

                            };
                            generatedJobIssue.Add(jobIssueCreateDto);

                            if (tempProductId > 0)
                            {
                                var jobPartCreateDto = new JobPartDto
                                {
                                    Id = 0,
                                    ProductId = tempProductId,
                                    Quantity = 1
                                };

                                generatedJobPart.Add(jobPartCreateDto);
                            }

                            var newJob = new JobDto
                            {
                                IsActive = true,
                                CompanyId = company.Id,
                                ClientId = (int)client.Id,
                                ContactId = tempContactId,
                                CreatedByUserId = 2,
                                JobSubTypeId = tempSubTypeId,
                                JobTypeId = (int)tempJobTypeId,
                                Description = tempDescription,
                                LeadEngineerId = tempEngineerId,
                                TechComments = tempComment,
                                JobStatusId = tempJobStatusId,
                                JobPriorityId = tempJobPriority,
                                ScheduleDateEnd = DateTime.Now,
                                EstimatedDuration = tempEstimationDuration,
                                JobIssues = generatedJobIssue,
                                JobParts = generatedJobPart
                            };

                            generatedJobs.Add(newJob);
                        }
                    }
                }
            }
            return generatedJobs;
        }


        private async Task<List<LinkedJobDto>> GetAllLinkedJobsAsync(
            int jobId,
            int companyId)
        {
            // Get all jobs belonging to the same company
            var companyJobs = (await _unitOfWork.JobRepository.Where(
                j => j.CompanyId == companyId
            )).ToList();

            var jobsById = companyJobs.ToDictionary(j => j.Id);

            if (!jobsById.ContainsKey(jobId))
                return new List<LinkedJobDto>();

            // Build a graph of job relationships
            var graph = companyJobs.ToDictionary(
                j => j.Id,
                j => new HashSet<int>()
            );

            foreach (var job in companyJobs)
            {
                foreach (var linkedId in job.LinkedJobIds ?? new List<int>())
                {
                    // Ignore self-links and invalid/cross-company links
                    if (linkedId == job.Id || !jobsById.ContainsKey(linkedId))
                        continue;

                    // Treat relationships as bidirectional
                    graph[job.Id].Add(linkedId);
                    graph[linkedId].Add(job.Id);
                }
            }

            // BFS: discover every job in the connected chain
            var visited = new HashSet<int> { jobId };
            var queue = new Queue<int>();
            queue.Enqueue(jobId);

            while (queue.Count > 0)
            {
                var currentId = queue.Dequeue();

                foreach (var linkedId in graph[currentId])
                {
                    if (visited.Add(linkedId))
                    {
                        queue.Enqueue(linkedId);
                    }
                }
            }

            // Return all connected jobs except the current job
            return visited
                .Where(id => id != jobId)
                .Select(id => new LinkedJobDto
                {
                    Id = id,
                    ExternalId = jobsById[id].ExternalId
                })
                .OrderBy(j => j.ExternalId)
                .ToList();
        }
        private static DateTimeOffset AddWorkingMinutes(
    DateTimeOffset start,
    int minutes,
    TimeZoneInfo timeZone)
        {
            if (minutes <= 0)
                return start;

            // Convert logged time to business-local time
            var current = TimeZoneInfo.ConvertTime(start, timeZone).DateTime;

            double remainingMinutes = minutes;

            while (remainingMinutes > 0)
            {
                // Skip weekends
                if (current.DayOfWeek == DayOfWeek.Saturday ||
                    current.DayOfWeek == DayOfWeek.Sunday)
                {
                    current = current.Date.AddDays(1).AddHours(8);
                    continue;
                }

                var workStart = current.Date.AddHours(8);
                var workEnd = current.Date.AddHours(18);

                // Before 8 AM
                if (current < workStart)
                    current = workStart;

                // After 6 PM
                if (current >= workEnd)
                {
                    current = current.Date.AddDays(1).AddHours(8);
                    continue;
                }

                // Remaining working minutes today
                double availableMinutes =
                    (workEnd - current).TotalMinutes;

                double minutesToAdd =
                    Math.Min(remainingMinutes, availableMinutes);

                current = current.AddMinutes(minutesToAdd);
                remainingMinutes -= minutesToAdd;
            }

            // Convert the calculated local deadline back to UTC
            var utcDeadline = TimeZoneInfo.ConvertTimeToUtc(
                DateTime.SpecifyKind(current, DateTimeKind.Unspecified),
                timeZone
            );

            return new DateTimeOffset(utcDeadline, TimeSpan.Zero);
        }

    }


}
