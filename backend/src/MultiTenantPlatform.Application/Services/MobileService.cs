using AutoMapper;
using MultiTenantPlatform.Domain.Repositories;
using MultiTenantPlatform.Domain.UnitOfWork;
using Microsoft.AspNetCore.Http;
using MultiTenantPlatform.Application.IServices;
using MultiTenantPlatform.Domain.Models.Entities;
using MultiTenantPlatform.Domain.Enums;
using MultiTenantPlatform.Application.DTOs;

namespace MultiTenantPlatform.Application.Services
{
    public class MobileService : IMobileService
    {
        private readonly IMobileRepository _mobileRepository;
        private readonly IBlobService _blobService;
        private readonly IMapper _mapper;
        private readonly IUnitOfWork _unitOfWork;
        public MobileService(IMobileRepository mobileRepository,IBlobService blobService, IMapper mapper, IUnitOfWork unitOfWork)
        {
            _mobileRepository = mobileRepository;
            _blobService = blobService;
            _mapper = mapper;
            _unitOfWork = unitOfWork;
        }

        public async Task<IEnumerable<MobileJobDto>> GetAllJobsByEngineerIdAsync(int engineerId)
        {
            var jobs = await _mobileRepository.GetAllJobsByEngineerIdAsync(engineerId);

            var dtos = _mapper.Map<IEnumerable<MobileJobDto>>(jobs);

            var jobSessionsLookup = jobs
                .SelectMany(job => job.JobSessions)
                .Where(session => session.EngineerAssignedId == engineerId)
                .ToLookup(session => session.JobId);

            foreach (var dto in dtos)
            {
                var jobSessions = jobSessionsLookup[dto.Id].OrderByDescending(s => s.Id).FirstOrDefault();
                if (jobSessions != null)
                {
                    dto.SessionId = jobSessions.Id;
                    dto.SessionStatus = jobSessions.JobSessionStatusId;
                }
            }

            return dtos;
        }


        public async Task<MobileJobDto> GetJobByIdAsync(int jobId, int engineerId)
        {
            var job = await _mobileRepository.GetJobByIdAsync(jobId, engineerId);
            var dto = _mapper.Map<MobileJobDto>(job);
            var jobsessions = job.JobSessions.Where(s => s.EngineerAssignedId == engineerId).OrderByDescending(s => s.Id).FirstOrDefault();
            if (jobsessions != null)
            {
                dto.SessionId = jobsessions.Id;
                dto.SessionStatus = jobsessions.JobSessionStatusId;
            }
            return dto;
        }

        public async Task CloseJobByLeadEngineer(CloseJobDto dto)
        {
            var job = await _unitOfWork.JobRepository.GetByIdAsync(dto.JobId, "JobSessions");

            if (job == null)
                throw new KeyNotFoundException($"Job with ID {dto.JobId} not found.");

            if (job.LeadEngineerId != dto.UserId)
                throw new UnauthorizedAccessException("You are not authorized to close this job.");

            if (!await ValidateJobClosure(job))
                throw new InvalidOperationException("Job cannot be closed. Please make sure all issues are resolved and all job MSs are valid.");

            UpdateJobSessions(job,dto.ActionDate);
            job.JobStatusId = (int)JobStatusEnum.RESOLVED;
            //upload signatures
            if (dto.ClientSignature != null)
            {
                Uri? clientSignature = await SaveImageToBlobStorage(dto.ClientSignature, dto.JobId);
                job.ClientSignature = clientSignature?.AbsoluteUri;
                job.ClientNameOnSignature = dto?.ClientNameOnSignature;
            }

            if (dto.EngineerSignature != null)
            {
                Uri? engineerSignature = await SaveImageToBlobStorage(dto.EngineerSignature, dto.JobId);
                job.EngineerSignature = engineerSignature?.AbsoluteUri;
                job.EngineerNameOnSignature = dto?.EngineerNameOnSignature;
            }


            _unitOfWork.JobRepository.Update(job);

            await _unitOfWork.JobActionRepository.AddAsync(new JobAction
            {
                ActionDate = DateTime.Now,
                ClientId = job.ClientId,
                Comments = "Job Resolved",
                CreatedByUserId = dto.UserId,
                JobActionTypeId = (int)JobActionTypeEnum.ResolvedOnMobile,
                JobId = job.Id,
            });
            await _unitOfWork.CommitAsync();
        }

        public async Task CloseJobByAssistantEngineer(CloseJobDto dto)
        {
            var job = await _unitOfWork.JobRepository.GetByIdAsync(dto.JobId, "JobSessions");
            if (job == null)
                throw new KeyNotFoundException($"Job with ID {dto.JobId} not found.");

            if (job.LeadEngineerId == dto.UserId)
                throw new UnauthorizedAccessException("You are not authorized to close this job.");

            if (!await AreAllIssuesResolved(job.Id, dto.UserId))
                throw new InvalidOperationException("Job cannot be closed. Please make sure all issues are resolved.");

            var jobSession = job.JobSessions
                .Where(s => s.EngineerAssignedId == dto.UserId)
                .OrderByDescending(s => s.Id)
                .FirstOrDefault();
             jobSession!.JobSessionStatusId = (int)JobSessionStatusEnum.RESOLVEDBYASSISTANTENGINEER;
            jobSession.WorkEnd = dto.ActionDate;

            await _unitOfWork.JobActionRepository.AddAsync(new JobAction
            {
                ActionDate = DateTime.Now,
                ClientId = job.ClientId,
                Comments = "Job Resolved by assistant engineer",
                CreatedByUserId = dto.UserId,
                JobActionTypeId = (int)JobActionTypeEnum.ResolvedOnMobile,
                JobId = job.Id,
            });
            await _unitOfWork.CommitAsync();
        }

        public async Task UpdateIssueResolutionAsync(MobileIssueResolutionUpdateDto dto)
        {
            var issue = await _unitOfWork.IssueRepository.GetByIdAsync(dto.IssueId);
            issue.Resolution = dto.Resolution;
            issue.ModifiedDate = DateTime.Now;
            issue.JobSessionId = dto.SessionId;
            issue.Resolved = dto.Resolved;
            _unitOfWork.IssueRepository.Update(issue);
            await _unitOfWork.CommitAsync();
        }

        public async Task UpdateSessionStatusAsync(MobileJobSessionActionDto dto)
        {

            var jobSession = await _unitOfWork.JobSessionRepository.GetByIdAsync(dto.SessionId);
            if (jobSession == null)
            {
                throw new KeyNotFoundException($"Session with ID {dto.SessionId} not found.");
            }
            if (dto.Status == JobSessionStatusEnum.StartWorking || dto.Status == JobSessionStatusEnum.StartTraveling)
            {
                // Check if the engineer has an active session in another job
                var activeSession = await _unitOfWork.JobSessionRepository.Where(js =>
                    js.EngineerAssignedId == jobSession.EngineerAssignedId &&
                    js.JobId != jobSession.JobId && // Another job
                    js.IsActive &&
                    js.JobSessionStatusId != (int)JobSessionStatusEnum.FINISHED &&
                    js.JobSessionStatusId != (int)JobSessionStatusEnum.RESOLVED &&
                    js.JobSessionStatusId != (int) JobSessionStatusEnum.NotStarted
                );

                if (activeSession.Any())
                {
                    throw new InvalidOperationException("You cannot start working on this job because you are already working on another job.");
                }
            }

            switch (dto.Status)
                {
                    case JobSessionStatusEnum.StartTraveling:
                        StartTraveling(jobSession,dto.ActionDate);
                        break;

                    case JobSessionStatusEnum.StopTraveling:
                        await StopTraveling(jobSession, dto.ActionDate);
                        break;

                    case JobSessionStatusEnum.StartWorking:
                        StartWorking(jobSession, dto.ActionDate);
                        break;

                    case JobSessionStatusEnum.StopWorking:
                        await StopWorking(jobSession, jobSession.JobId!.Value, dto.ActionDate);
                        break;
                    default:
                     break;
                }

                jobSession.ModifiedDate = DateTime.Now;
                _unitOfWork.JobSessionRepository.Update(jobSession);
                await _unitOfWork.CommitAsync();
        }

        public async Task<bool> CreateIssue(MobileJobIssueDto jobIssueDto)
        {
            var job = await _unitOfWork.JobRepository.GetByIdAsync(jobIssueDto.JobId);

            List<int> engineerIds = new();

            var openSessions = await _unitOfWork.JobSessionRepository.Where(js => js.JobId == jobIssueDto.JobId
                                                                   && (js.JobSessionStatusId != (int)JobSessionStatusEnum.CANCELLED
                                                                   || js.JobSessionStatusId != (int)JobSessionStatusEnum.FINISHED
                                                                   || js.JobSessionStatusId != (int)JobSessionStatusEnum.REMOTEFINISHED
                                                                   || js.JobSessionStatusId != (int)JobSessionStatusEnum.RESOLVED
                                                                   || js.JobSessionStatusId != (int)JobSessionStatusEnum.RESOLVEDBYASSISTANTENGINEER));

            foreach (var session in openSessions)
            {
                if (!engineerIds.Contains((int)session.EngineerAssignedId))
                    engineerIds.Add((int)session.EngineerAssignedId);
            }


            if (engineerIds != null)
            {
                foreach (var engId in engineerIds)
                {
                    bool succeed = await CreateJobIssue(jobIssueDto, engId);
                }
            }

            await _unitOfWork.CommitAsync();

            return true;
        }

        public async Task CreateEngineerLocationAsync(int engineerId,EngineerLocationCreateDto dto)
        {

            var engineer =await _unitOfWork.UserRepository.GetByIdAsync(engineerId);

            if (engineer == null)
            {
                throw new KeyNotFoundException( $"Engineer with ID {engineerId} not found.");
            }

            var engineerLocation = new EngineerLocation
            {
                EngineerId = engineerId,

                CompanyId = engineer.CompanyId,

                Latitude = dto.Latitude,

                Longitude = dto.Longitude,

                Action = dto.Action,

                ActionDate = dto.ActionDate,

                JobId = dto.JobId,

                JobSessionId = dto.JobSessionId,

                CreatedAt = DateTime.UtcNow,

                IsActive = true
            };

            await _unitOfWork.EngineerLocationRepository.AddAsync(engineerLocation);

            await _unitOfWork.CommitAsync();
        }
        public async Task<IEnumerable<EngineerLocationDto>> GetLatestEngineerLocationsTodayAsync(int companyId)
        {
            var today = DateTime.UtcNow.Date;
            var tomorrow = today.AddDays(1);

            var locations =
                await _unitOfWork.EngineerLocationRepository.Where(x =>
                    x.CompanyId == companyId &&
                    x.IsActive &&
                    x.ActionDate >= today &&
                    x.ActionDate < tomorrow,"Engineer");

            var latestLocations = locations
                .GroupBy(x => x.EngineerId)
                .Select(group =>
                    group
                        .OrderByDescending(x => x.ActionDate)
                        .ThenByDescending(x => x.Id)
                        .First())
                .Select(x => new EngineerLocationDto
                {
                    Id = x.Id,

                    EngineerId = x.EngineerId,
                    EngineerName = x.Engineer?.FullName,

                    CompanyId = x.CompanyId,

                    Latitude = x.Latitude,

                    Longitude = x.Longitude,

                    Action = x.Action,

                    ActionDate = x.ActionDate,

                    JobId = x.JobId,

                    JobSessionId = x.JobSessionId
                })
                .ToList();

            return latestLocations;
        }

        private async Task<bool> CreateJobIssue(MobileJobIssueDto jobIssueDto, int engId)
        {
            var job = await _unitOfWork.JobRepository.GetByIdAsync(jobIssueDto.JobId);

            JobIssue jobIssue = new JobIssue
            {
                AssignedEngId = engId,
                CreatedAt = DateTime.Now,
                CreatedByUserId = engId,
                CreatedOn = "mobile",
                Description = jobIssueDto.Description,
                IsActive =true,
                IsDeleted = false,
                JobId = jobIssueDto.JobId,
                JobIssuePriority = jobIssueDto.JobIssuePriority,
                JobSessionId = jobIssueDto.JobSessionId,
                ModifiedDate = DateTime.Now,
                Resolved = 0,
                AssetId = jobIssueDto.AssetId,
            };

            if (jobIssue.AssetId.HasValue)
            {
                jobIssue.Asset = await _unitOfWork.AssetRepository.GetByIdAsync((int)jobIssue.AssetId);
            }

            var createdIssue = await _unitOfWork.IssueRepository.AddAsync(jobIssue);

            await _unitOfWork.CommitAsync();

            var issueObj = await _unitOfWork.IssueRepository.GetByIdAsync(createdIssue.Id, "Asset.AssetType");

            if (issueObj?.Asset != null)
            {
                var maintenanceSheetsByAssetId = await _mobileRepository.GetMSsByAssetTypeId((int)issueObj.Asset.AssetTypeId);

                foreach (var ms in maintenanceSheetsByAssetId)
                {
                    await CreateJobMS(ms, job, $"Asset / {issueObj.Asset.AssetType.Name}");
                }
            }

            return true;
        }

        private async Task CreateJobMS(MaintenanceSheet ms, Job job, string source)
        {
            if (!await _mobileRepository.IsAlreadyCreated(ms.Id, job.Id))
            {
                var msJob = new JobMS
                {
                    CompanyId = job.CompanyId,
                    JobId = job.Id,
                    MaintenanceSheetId = ms.Id,
                    CreatedAt = DateTimeOffset.Now,
                    CreatedByUserId = job.CreatedByUserId,
                    IsActive = true,
                    IsDeleted = false,
                    Source = source
                };

                await _unitOfWork.JobMSRepsitory.AddAsync(msJob);
            }
        }

        private void StartTraveling(JobSession jobSession, DateTime ActionDate)
        {
            jobSession.TravelStart = ActionDate;
            jobSession.IsTraveling = true;
            jobSession.JobSessionStatusId = (int)JobSessionStatusEnum.StartTraveling;
        }

        private async Task StopTraveling(JobSession jobSession, DateTime ActionDate)
        {
            jobSession.TravelEnd = ActionDate;
            jobSession.IsTraveling = false;
            jobSession.JobSessionStatusId = (int)JobSessionStatusEnum.FINISHED;

            var newJobSession = CreateNewSession(jobSession);
            await _unitOfWork.JobSessionRepository.AddAsync(newJobSession);
        }

        private void StartWorking(JobSession jobSession, DateTime ActionDate)
        {
            jobSession.WorkStart = ActionDate;
            jobSession.TravelEnd = jobSession.TravelStart !=null ? ActionDate: null;
            jobSession.IsWorking = true;
            jobSession.IsTraveling = false;
            jobSession.JobSessionStatusId = (int)JobSessionStatusEnum.StartWorking;
        }

        private async Task StopWorking(JobSession jobSession, int jobId, DateTime ActionDate)
        {
            jobSession.WorkEnd = ActionDate;
            jobSession.IsWorking = false;
            jobSession.JobSessionStatusId = (int)JobSessionStatusEnum.FINISHED;

            var newSession = CreateNewSession(jobSession);
            await _unitOfWork.JobSessionRepository.AddAsync(newSession);
        }

        private JobSession CreateNewSession(JobSession jobSession)
        {
            return new JobSession
            {
                JobId = jobSession.JobId,
                ClientId = jobSession.ClientId,
                CreatedByUserId = jobSession.EngineerAssignedId,
                ScheduleDate = jobSession?.ScheduleDate,
                EngineerAssignedId = jobSession?.EngineerAssignedId,
                JobSessionStatusId = (int)JobSessionStatusEnum.NotStarted,
                CreatedAt = DateTime.Now,
                ModifiedDate = DateTime.Now,
                IsTraveling = false,
                IsWorking = false,
                IsActive = true,
                IsDeleted = false,
            };
        }

        private async Task<bool> AreAllIssuesResolved(int jobId, int engineerId)
        {
            return await _unitOfWork.IssueRepository.AreAllIssuesResolved(jobId, engineerId);
        }

        private async Task<bool> AreAllJobMSsValid(int jobId)
        {
            return await _unitOfWork.JobMSRepsitory.AreAllJobMSsValid(jobId);
        }
        private async Task<bool> ValidateJobClosure(Job job)
        {
            var allIssuesResolved = await AreAllIssuesResolved(job.Id, job.LeadEngineerId.Value);
            var allJobMSsValid = await AreAllJobMSsValid(job.Id);
            return allIssuesResolved && allJobMSsValid;
        }

        private void UpdateJobSessions(Job job,DateTime actionDate)
        {
            // Finish all unfinished sessions
            foreach (var session in job.JobSessions.Where(s => s.JobSessionStatusId != (int)JobSessionStatusEnum.FINISHED))
            {
                session.JobSessionStatusId = (int)JobSessionStatusEnum.FINISHED;
                session.WorkEnd = actionDate;
                _unitOfWork.JobSessionRepository.Update(session);
            }

            // Resolve the last session for the lead engineer
            var lastSession = job.JobSessions
                .Where(s => s.EngineerAssignedId == job.LeadEngineerId)
                .OrderByDescending(s => s.Id)
                .FirstOrDefault();

            if (lastSession != null)
            {
                lastSession.WorkEnd = actionDate;
                lastSession.JobSessionStatusId = (int)JobSessionStatusEnum.RESOLVED;
                _unitOfWork.JobSessionRepository.Update(lastSession);
            }
        }


        private async Task<Uri?> SaveImageToBlobStorage(IFormFile file, int jobId)
        {
            string blobName = $"job_{jobId}";

            using (var stream = file.OpenReadStream())
            {
                return await _blobService.UploadFileAsync(stream, blobName);
            }
        }



    }
}
