using Microsoft.EntityFrameworkCore;
using MultiTenantPlatform.Infrastructure;
using MultiTenantPlatform.Domain.Repositories;
using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Infrastructure.Repositories
{
    public class JobRepository : Repository<Job>, IJobRepository
    {
        private AppDbContext? AppDbContext => _context as AppDbContext;


        public JobRepository(AppDbContext context) : base(context)
        {

        }

        public Task<Job> GetJobByIdAsync(int id)
        {
            return AppDbContext?.Jobs
                .Include(j => j.Client)
                .Include(j => j.JobType)
                .Include(j => j.JobSubType)
                .Include(j => j.LeadEngineer)
                .Include(j => j.JobStatus)
                .Include(j => j.JobPriority)
                .Include(j => j.JobParts)
                     .ThenInclude(j => j.Product)
                .Include(j => j.JobSessions)
                    .ThenInclude(j => j.JobSessionStatus)
                .Include(j => j.JobSessions)
                    .ThenInclude(j => j.EngineerAssigned)
                .Include(j => j.JobActions)
                    .ThenInclude(j => j.JobActionType)
                .Include(j => j.JobActions)
                    .ThenInclude(j => j.CreatedByUser)
                .Include(j => j.JobIssues)
                            .ThenInclude(j => j.Asset)

                .Include(j => j.JobIssues)
                            .ThenInclude(ji => ji.JobIssueAssets)
                                .ThenInclude(a => a.Asset)
            .ThenInclude(a => a.AssetType)
                .Include(j => j.JobAttachments)
               .Include(j => j.JobMSs
    .Where(ms => ms.IsActive && !ms.IsDeleted))
    .ThenInclude(j => j.MaintenanceSheet)
        .ThenInclude(j => j.MSFields)
            .ThenInclude(j => j.MSFieldType)

        .Include(j => j.JobMSs
            .Where(ms => ms.IsActive && !ms.IsDeleted))
            .ThenInclude(j => j.MSDatas)

            .Include(j => j.JobMSs
                .Where(ms => ms.IsActive && !ms.IsDeleted))
                .ThenInclude(j => j.Asset)
                    .ThenInclude(a => a.AssetType)
                            .FirstOrDefaultAsync(j => j.Id == id)!;

        }

        public async Task<Job> LogJobFromVisitAsync(User currentUser, Job logJob, int source)
        {
            if (validateJob(currentUser, logJob))
            {

                //todo: use Transaction while creating a job from visit
                //    using (var transaction = await AppDbContext!.Database.BeginTransactionAsync())
                {
                    try
                    {
                        Job dbJob = AppDbContext!.Jobs.Add(logJob).Entity;
                        await AppDbContext.SaveChangesAsync();

                        addJobIssue(dbJob);
                        addJobAction(currentUser, dbJob, source);
                        addJobAssignedActionIfEngineerAssigned(currentUser, dbJob, source);
                        addJobSession(currentUser, dbJob);

                        await AppDbContext.SaveChangesAsync();

                        //  transaction.Commit(); 
                        return dbJob;
                    }
                    catch (Exception)
                    {
                        //     transaction.Rollback(); 
                        throw;
                    }
                }
            }
            else
            {
                throw new Exception("Invalid job");
            }
        }
        public async Task<List<Job>> GetSLAMonitorCandidatesAsync(int companyId)
        {
            var activeStatuses = new[]
            {
                1,2,3,8,9
    };

            return await _context.Set<Job>()
                .AsNoTracking()
                .Where(j =>
                    j.CompanyId == companyId &&
                    j.IsActive &&
                    !j.IsDeleted &&
                    j.JobStatusId.HasValue &&
                    activeStatuses.Contains(j.JobStatusId.Value) &&
                    j.JobPriorityId.HasValue
                )
                .Include(j => j.JobPriority)
                .Include(j => j.Client)
                .Include(j => j.LeadEngineer)
                .ToListAsync();
        }

        private bool validateJob(User currentUser, Job job)
        {
            //to do -> validate user role and engineer to create a job
            return job != null
                && !string.IsNullOrEmpty(job.Description);
            // && IsUserAllowedToLogJobForClient(userInfo, job.ClientID)
            //  && (!job.EngineerId.HasValue || userAdminRepository.ValidateEngineerId(userInfo, job.EngineerID.Value))
        }

        private async void addJobIssue(Job dbJob)
        {
            JobIssue jobIssue = new JobIssue()
            {
                Description = dbJob.Description,
                Job = dbJob,
            };
            await AppDbContext!.JobIssues.AddAsync(jobIssue);
        }


        private async void addJobAction(User currentUser, Job dbJob, int source)
        {
            JobAction jobAction = new JobAction()
            {
                JobActionTypeId = source,
                Job = dbJob,
                Source = source.ToString(),
                CreatedByUserId = currentUser.Id,
                Comments = "Job Created",
                ActionDate = DateTime.Now,
                ClientId = dbJob.ClientId,

            };
            await AppDbContext!.JobActions.AddAsync(jobAction);
        }
        private async void addJobAssignedActionIfEngineerAssigned(User currentUser, Job dbJob, int source)
        {
            if (dbJob.LeadEngineerId.HasValue && dbJob.LeadEngineerId > 0)
            {
                JobAction jobAction = new JobAction()
                {
                    JobActionTypeId = source,
                    Job = dbJob,
                    Source = source.ToString(),
                    CreatedByUserId = currentUser.Id,
                    Comments = "Job Assigned",
                    ActionDate = DateTime.Now,
                    ClientId = dbJob.ClientId,

                };
                await AppDbContext!.JobActions.AddAsync(jobAction);
            }

        }
        private async void addJobSession(User currentUser, Job dbJob)
        {
            JobSession jobSession = new JobSession();
            if (!dbJob.LeadEngineerId.HasValue || dbJob.LeadEngineerId < 0)
            {
                jobSession = new JobSession()
                {
                    EngineerAssignedId = null,
                    Job = dbJob,
                    ScheduleDate = dbJob.JobDate,
                    CreatedByUserId = currentUser.Id,
                };

            }
            else
            {
                jobSession = new JobSession()
                {
                    EngineerAssignedId = dbJob.LeadEngineerId == 0 ? currentUser.Id : dbJob.LeadEngineerId,
                    Job = dbJob,
                    ScheduleDate = dbJob.JobDate,
                };
            }
            await AppDbContext!.JobSessions.AddAsync(jobSession);
        }

        public async Task<IEnumerable<Job>> GetAllJobsByClientIdAsync(int clientId, int? jobStatusId)
        {
            return await AppDbContext!.Jobs
                .Where(x => x.ClientId == clientId &&
                            (!jobStatusId.HasValue || x.JobStatusId == jobStatusId))
                .Include(a => a.Client)
                .Include(a => a.JobType)
                .Include(a => a.JobPriority)
                .Include(a => a.JobSubType)
                .Include(a => a.JobStatus)
                .Include(a => a.LeadEngineer)
                .OrderByDescending(x => x.Id)
                .ToListAsync();
        }

        public async Task<Dictionary<int, int>> GetJobCountsByStatusAsync(int companyId)
        {
            return await AppDbContext.Jobs
                .Where(x => x.CompanyId == companyId && x.IsActive)
                .GroupBy(j => j.JobStatusId)
                .Select(g => new { JobStatusId = g.Key, Count = g.Count() })
                .ToDictionaryAsync(x => x.JobStatusId.Value, x => x.Count);
        }
        public async Task<(int, IReadOnlyList<Job>)> GetAllJobPagedAsync(bool isActive, int companyId, string keyword, string statusIds, int page, int size)
        {
            var query = AppDbContext?
                .Jobs
                .Include(j => j.Client)
                .Include(j => j.JobType)
                .Include(j => j.JobSubType)
                .Include(j => j.LeadEngineer)
                .Include(j => j.JobStatus)
                .Include(j => j.JobClosingDelay)
                .Include(j => j.JobPriority)
                .Where(j => j.CompanyId == companyId && j.IsActive == isActive)
                .OrderByDescending(j => j.Id)
                .AsNoTracking()!;

            query = ApplyFilters(query, keyword, statusIds);

            var totalCount = await query.CountAsync();
            var items = totalCount <= size ?
                await query.ToListAsync() :
                await query.Skip((page - 1) * size).Take(size).ToListAsync();

            return (totalCount, items);
        }

        public async Task<IReadOnlyList<Job>> GetAllJobAsync(bool isActive, int companyId, string keyword, string statusIds)
        {
            var query = AppDbContext?
                .Jobs
                .Include(j => j.Client)
                .Include(j => j.JobType)
                .Include(j => j.JobSubType)
                .Include(j => j.LeadEngineer)
                .Include(j => j.JobStatus)
                .Include(j => j.JobClosingDelay)
                .Include(j => j.JobPriority)
                .Where(j => j.CompanyId == companyId && j.IsActive == isActive)
                .OrderByDescending(j => j.Id)
                .AsNoTracking()!;

            query = ApplyFilters(query, keyword, statusIds);

            return await query.ToListAsync();
        }

        private IQueryable<Job> ApplyFilters(IQueryable<Job> query, string keyword, string statusIds)
        {
            if (!string.IsNullOrWhiteSpace(keyword))
            {
                DateTime parsedDate;
                bool isDate = DateTime.TryParseExact(
                    keyword,
                    new[] { "dd/MM/yyyy hh:mm tt", "dd/MM/yyyy", "dd/MM", "MMMM yyyy", "MMMM", "yyyy" },
                    System.Globalization.CultureInfo.InvariantCulture,
                    System.Globalization.DateTimeStyles.None,
                    out parsedDate
                );

                query = query.Where(j =>
                                   j.ExternalId.ToString()!.Contains(keyword) ||
                                   (j.Client != null && j.Client.Name != null && j.Client.Name.ToLower().Contains(keyword.ToLower())) ||
                                   //(j.Site != null && j.Site.AddressLine1 != null && j.Site.AddressLine1.ToLower().Contains(keyword.ToLower())) ||
                                   //  (j.Site != null && j.Site.AddressLine2 != null && j.Site.AddressLine2.ToLower().Contains(keyword.ToLower())) ||
                                   (j.JobType != null && j.JobType.Name != null && j.JobType.Name.ToLower().Contains(keyword.ToLower())) ||
                                   (j.JobSubType != null && j.JobSubType.Name != null && j.JobSubType.Name.ToLower().Contains(keyword.ToLower())) ||
                                   (j.LeadEngineer != null && j.LeadEngineer.FullName != null && j.LeadEngineer.FullName.ToLower().Contains(keyword.ToLower())) ||
                                   (j.JobStatus != null && j.JobStatus.Status != null && j.JobStatus.Status.ToLower().Contains(keyword.ToLower())) ||
                                   (j.JobPriority != null && j.JobPriority.Name != null && j.JobPriority.Name.ToLower().Contains(keyword.ToLower())) ||
                                   (j.JobClosingDelay != null && j.JobClosingDelay.Reason != null && j.JobClosingDelay.Reason.ToLower().Contains(keyword.ToLower())) ||
                                   (isDate && j.ScheduleDateEnd.HasValue && (
                                       (parsedDate.Year != 1 && j.ScheduleDateEnd.Value.Year == parsedDate.Year) &&
                                       (parsedDate.Month != 1 && j.ScheduleDateEnd.Value.Month == parsedDate.Month) &&
                                       (parsedDate.Day != 1 && j.ScheduleDateEnd.Value.Day == parsedDate.Day)
                                   )));

            }

            if (!string.IsNullOrWhiteSpace(statusIds))
            {
                var ids = statusIds.Split(";");
                query = query.Where(j => ids.Contains(j.JobStatus.Status.ToLower()));
            }

            return query;
        }

        public async Task<Job> GetDetails(int jobId, int? companyId)
        {
            var details = await AppDbContext!.Jobs
                .Include(j => j.Client)
                .Include(j => j.Contact)
                .Include(j => j.JobType)
                .Include(j => j.JobSubType)
                .Include(j => j.LeadEngineer)
                .Include(j => j.JobStatus)
                .Include(j => j.JobClosingDelay)
                .Include(j => j.JobSessions)
                .ThenInclude(j => j.EngineerAssigned)
                .Include(j => j.JobPriority)
                .FirstOrDefaultAsync(j => j.Id == jobId &&
                 (companyId == 0 || (companyId != 0 && j.CompanyId == companyId)));
            return details;

        }
        public async Task<Job> GetWorkDocketDetails(int jobId)
        {
            var details = await AppDbContext!.Jobs
                .Include(j => j.Client)
                .Include(j => j.JobType)
                .Include(j => j.JobSubType)
                .Include(j => j.JobParts.Where(p => p.IsActive))
                    .ThenInclude(j => j.Product)
                .Include(j => j.JobSessions
                    .Where(s => s.IsActive && s.WorkStart != null))

                .Include(j => j.JobIssues
                    .Where(i => i.IsActive && !i.IsDeleted))
                    .ThenInclude(i => i.Asset)

                .Include(j => j.JobIssues
                    .Where(i => i.IsActive && !i.IsDeleted))
                    .ThenInclude(i => i.JobIssueAssets)
                        .ThenInclude(a => a.Asset)
                            .ThenInclude(a => a.AssetType)

                .FirstOrDefaultAsync(j => j.Id == jobId);

            return details;
        }
        public async Task<Job?> GetServiceReportDetails(int jobId)
        {
            var job = await AppDbContext!.Jobs
                .AsNoTracking()
                .AsSplitQuery()
                .Include(j => j.Client)
                .Include(j => j.Company)
                .Include(j => j.JobType)
                .Include(j => j.JobSubType)
                .Include(j => j.LeadEngineer)

                .Include(j => j.JobAttachments
                    .Where(a => a.IsActive))

                .Include(j => j.JobParts
                    .Where(p => p.IsActive))
                    .ThenInclude(p => p.Product)

                .Include(j => j.JobSessions
                    .Where(s => s.IsActive && s.WorkStart != null))

                // Issues and assets
                .Include(j => j.JobIssues
                    .Where(i => i.IsActive && !i.IsDeleted))
                    .ThenInclude(i => i.Asset)

                .Include(j => j.JobIssues
                    .Where(i => i.IsActive && !i.IsDeleted))
                    .ThenInclude(i => i.JobIssueAssets)
                        .ThenInclude(a => a.Asset)
                            .ThenInclude(a => a.AssetType)

                // Maintenance sheets and fields
                .Include(j => j.JobMSs
                    .Where(ms =>
                        ms.IsActive
                        && !ms.IsDeleted
                        && ms.MaintenanceSheet.IsActive))
                    .ThenInclude(j => j.MaintenanceSheet)
                        .ThenInclude(ms => ms.MSFields
                            .Where(f => f.IsActive))

                // Maintenance sheet answers
                .Include(j => j.JobMSs
                    .Where(ms =>
                        ms.IsActive
                        && !ms.IsDeleted
                        && ms.MaintenanceSheet.IsActive))
                    .ThenInclude(j => j.MSDatas)

                // Maintenance sheet asset
                .Include(j => j.JobMSs
                    .Where(ms =>
                        ms.IsActive
                        && !ms.IsDeleted
                        && ms.MaintenanceSheet.IsActive))
                    .ThenInclude(j => j.Asset)
                        .ThenInclude(a => a.AssetType)

                .FirstOrDefaultAsync(j => j.Id == jobId);

            return job;
        }

        public Task<Job> GetIssues(int jobId)
        {
            throw new NotImplementedException();
        }

        public async Task<IEnumerable<JobSession>> GetSessions(int jobId)
        {
            var sessions = await AppDbContext!.JobSessions
              .Include(j => j.EngineerAssigned)
              .Include(j => j.JobSessionStatus)
              .Where(j => j.JobId == jobId)
              .ToListAsync();
            return sessions;
        }

        public async Task<IEnumerable<JobMS>> GetJobMS(int jobId)
        {
            var jobMS = await AppDbContext!.JobMSs
                .Include(j => j.MaintenanceSheet)
                .Include(j => j.Asset)
                    .ThenInclude(a => a.AssetType)
                .Where(j =>
                    j.JobId == jobId
                    && j.IsActive
                    && !j.IsDeleted)
                .ToListAsync();

            return jobMS;
        }

        public Task<Job> GetParts(int jobId)
        {
            throw new NotImplementedException();
        }

        public Task<Job> GetJobAttachments(int jobId)
        {
            throw new NotImplementedException();
        }

        public Task<Job> GetSignature(int jobId)
        {
            throw new NotImplementedException();
        }

        public async Task<IEnumerable<JobAction>> GetHistory(int jobId)
        {
            var actions = await AppDbContext!.JobActions
                .Include(j => j.CreatedByUser)
                .Include(j => j.JobActionType)
             .Where(j => j.JobId == jobId)
             .ToListAsync();
            return actions;
        }
    }
}
