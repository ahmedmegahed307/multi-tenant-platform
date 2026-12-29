using AutoMapper;
using MultiTenantPlatform.Application.DTOs;
using MultiTenantPlatform.Application.IServices;
using MultiTenantPlatform.Domain.Enums;
using MultiTenantPlatform.Domain.Models.Entities;
using MultiTenantPlatform.Domain.Repositories;
using MultiTenantPlatform.Domain.UnitOfWork;

namespace MultiTenantPlatform.Application.Services
{

    public class JobIssueService : Service<JobIssue,JobIssueDto>, IJobIssueService
    {
        private readonly IUnitOfWork _unitOfWork;
        private readonly IMapper _mapper;
        private readonly ICurrentUserService _currentUserService;
        private readonly IJobMSService _jobMSService;
        public JobIssueService(IUnitOfWork unitOfWork, IGenericRepository<JobIssue> repository,IMapper mapper, ICurrentUserService currentUserService, IJobMSService jobMSService) : base(unitOfWork, repository, mapper)
        {
            _unitOfWork = unitOfWork;
            _mapper = mapper;
            _currentUserService = currentUserService;
            _jobMSService = jobMSService;
        }

        public async Task CreateAsync(JobIssueDto dto)
        {
            var job = await _unitOfWork.JobRepository.GetByIdAsync(dto.JobId, "JobSessions.EngineerAssigned");

            if (job.JobStatusId == (int)JobStatusEnum.OPEN)
            {
                var issue = _mapper.Map<JobIssue>(dto);

                issue.JobSessionId = null;

                var assetIds = dto.AssetIds
                    ?? (dto.AssetId is int assetId && assetId > 0
                        ? new List<int> { assetId }
                        : new List<int>());

                await JobIssueAssetHelper.SetAssetsAsync(
                    _unitOfWork,
                    job,
                    issue,
                    assetIds);

                await _unitOfWork.IssueRepository.AddAsync(issue);

                await _unitOfWork.CommitAsync();

                await _jobMSService.AddMaintenanceSheets(issue, job);

                return;
            }

            if (job.LeadEngineerId != null && job.JobStatusId == (int)JobStatusEnum.ASSIGNED)
            {
                var assignedEngineers = job.JobSessions
                    .Where(js => js.EngineerAssignedId != null && js.IsActive)
                    .Select(js => js.EngineerAssignedId)
                    .Distinct()
                    .ToList();

                var sessions = new List<JobSession>();
                var createdIssues = new List<JobIssue>();

                foreach (var engineerId in assignedEngineers)
                {
                    // Get the latest session of the engineer
                    var lastSession = job.JobSessions
                        .Where(js => js.EngineerAssignedId == engineerId && js.IsActive)
                        .OrderByDescending(js => js.CreatedAt)
                        .FirstOrDefault();

                    // Check if the last session status is 'Finished' or 'Resolved'
                    if (lastSession == null ||
                        lastSession.JobSessionStatusId == (int)JobSessionStatusEnum.FINISHED ||
                        lastSession.JobSessionStatusId == (int)JobSessionStatusEnum.RESOLVED ||
                        lastSession.JobSessionStatusId == (int)JobSessionStatusEnum.RESOLVEDBYASSISTANTENGINEER 
                        )
                    {
                        // Create a new session
                        var jobSession = new JobSession
                        {
                            ClientId = job.ClientId,
                            CreatedAt = DateTime.Now,
                            CreatedByUserId = job.CreatedByUserId,
                            IsActive = true,
                            IsDeleted = false,
                            JobId = job.Id,
                            IsTraveling = false,
                            IsWorking = false,
                            ScheduleDate = job.ScheduleDateEnd,
                            JobSessionStatusId = (int)JobSessionStatusEnum.NotStarted,
                            EngineerAssignedId = engineerId
                        };
                        sessions.Add(jobSession);
                    }
                }

                // Create only the necessary sessions
                var createdSessions = await _unitOfWork.JobSessionRepository.AddRangeAsync(sessions);
                await _unitOfWork.CommitAsync();

                foreach (var engineerId in assignedEngineers)
                {
                    // Find the latest session (either the newly created or the existing active one)
                    var latestSession = job.JobSessions
                        .Where(js => js.EngineerAssignedId == engineerId && js.IsActive)
                        .OrderByDescending(js => js.CreatedAt)
                        .FirstOrDefault();

                    if (latestSession != null)
                    {
                        var issue = _mapper.Map<JobIssue>(dto);

                        issue.JobSessionId = latestSession.Id;
                        issue.AssignedEngId = engineerId;

                        var assetIds = dto.AssetIds
                            ?? (dto.AssetId is int assetId && assetId > 0
                                ? new List<int> { assetId }
                                : new List<int>());

                        await JobIssueAssetHelper.SetAssetsAsync(
                            _unitOfWork,
                            job,
                            issue,
                            assetIds);

                        createdIssues.Add(issue);
                    }
                }

                await _unitOfWork.IssueRepository.AddRangeAsync(createdIssues);
                await _unitOfWork.CommitAsync();

                foreach (var issue in createdIssues)
                {
                    await _jobMSService.AddMaintenanceSheets(issue, job);
                }

            }
        }


        public override async Task<JobIssueDto> Update(
    int id,
    JobIssueDto dto)
        {
            var currentUser = _currentUserService.GetCurrentUser();

            if (currentUser.CompanyId == null)
                throw new UnauthorizedAccessException();

            var issue = await _unitOfWork.IssueRepository
                .GetByIdAsync(
                    id,
                    "Job,JobIssueAssets.Asset.AssetType");

            if (issue == null ||
                issue.IsDeleted ||
                issue.Job == null ||
                issue.Job.CompanyId != currentUser.CompanyId.Value)
            {
                throw new Exception("Job issue not found");
            }

            var job = issue.Job;

            // Prevent accidentally moving an issue to another job.
            if (dto.JobId != job.Id)
            {
                throw new ArgumentException(
                    "The job of an existing issue cannot be changed.");
            }

            dto.Id = id;

            // Update the existing issue properties.
            _mapper.Map(dto, issue);

            // Update asset associations when provided.
            if (dto.AssetIds != null)
            {
                await JobIssueAssetHelper.SetAssetsAsync(
                    _unitOfWork,
                    job,
                    issue,
                    dto.AssetIds);
            }

            issue.ModifiedDate = DateTime.Now;

            await _unitOfWork.CommitAsync();

            // Attach maintenance sheets for the selected assets.
            if (dto.AssetIds != null)
            {
                await _jobMSService.AddMaintenanceSheets(
                    issue,
                    job);

                await _jobMSService.RemoveUnusedAssetSheetsAsync(
                    job.Id,
                    job.CompanyId);
            }

            return _mapper.Map<JobIssueDto>(issue);
        }

        public override void Remove(JobIssueDto dto)
        {
            var currentUser = _currentUserService.GetCurrentUser();

            if (currentUser.CompanyId == null)
                throw new UnauthorizedAccessException();

            var issue = _unitOfWork.IssueRepository
                .GetByIdAsync(dto.Id, "Job")
                .GetAwaiter().GetResult();

            if (issue == null ||
                issue.Job == null ||
                issue.Job.CompanyId != currentUser.CompanyId.Value)
            {
                throw new Exception("Job issue not found");
            }

            _unitOfWork.IssueRepository.Remove(issue);

            _unitOfWork.Commit();

            _jobMSService.RemoveUnusedAssetSheetsAsync(
                issue.JobId,
                issue.Job.CompanyId)
                .GetAwaiter().GetResult();
        }

        public async Task<IEnumerable<JobIssueDto>> GetAllAsync(int jobId)
        {
            var issues = await _unitOfWork.IssueRepository.GetAllAsync(jobId);
            return _mapper.Map<IEnumerable<JobIssueDto>>(issues);
        }
    }
}
