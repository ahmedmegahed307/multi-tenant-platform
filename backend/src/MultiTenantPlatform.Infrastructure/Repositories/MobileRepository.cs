using Microsoft.EntityFrameworkCore;
using MultiTenantPlatform.Infrastructure;
using MultiTenantPlatform.Domain.Repositories;
using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Infrastructure.Repositories
{
    public class MobileRepository : IMobileRepository
    {
        private readonly AppDbContext _context;
        public MobileRepository(AppDbContext context)
        {
            _context = context;
        }

        public async Task<IEnumerable<Job>> GetAllJobsByEngineerIdAsync(
    int engineerId)
        {
            var jobs = await _context.Jobs
                .OrderByDescending(j => j.Id)
                .AsNoTracking()
                .Include(j => j.JobPriority)
                .Include(j => j.JobSessions)
                .Include(j => j.LeadEngineer)
                .Include(j => j.Client)
                .Include(j => j.JobType)
                .Include(j => j.JobSubType)
                .Where(j =>
                    (j.LeadEngineerId == engineerId ||
                    (j.JobSessions.Any(s =>
                        s.EngineerAssignedId == engineerId)
                    && j.JobSessions.All(js =>
                        js.JobSessionStatusId != 12)))
                    && j.JobStatusId == 2)
                .OrderByDescending(j => j.Id)
                .Select(j => new Job
                {
                    Id = j.Id,
                    ExternalId = j.ExternalId,
                    ScheduleDateEnd = j.ScheduleDateEnd,
                    TechComments = j.TechComments,
                    Description = j.Description,
                    EstimatedDuration = j.EstimatedDuration,
                    JobPriority = j.JobPriority,
                    JobSessions = j.JobSessions,
                    LeadEngineer = j.LeadEngineer,
                    Client = j.Client,
                    JobType = j.JobType,
                    JobSubType = j.JobSubType
                })
                .ToListAsync();

            if (jobs.Count == 0)
                return jobs;

            var jobIds = jobs.Select(j => j.Id).ToList();

            var issues = await _context.JobIssues
                .AsNoTracking()
                .Where(ji =>
                    jobIds.Contains(ji.JobId)
                    && ji.AssignedEngId == engineerId
                    && ji.IsActive
                    && !ji.IsDeleted)
                .Include(ji => ji.Asset)
                .Include(ji => ji.JobIssueAssets)
                    .ThenInclude(a => a.Asset)
                        .ThenInclude(a => a.AssetType)
                .ToListAsync();

            var issuesByJob = issues.ToLookup(ji => ji.JobId);

            foreach (var job in jobs)
            {
                job.JobIssues = issuesByJob[job.Id].ToList();
            }

            return jobs;
        }



        public async Task<Job> GetJobByIdAsync(int jobId, int engineerId)
        {
            var job = await _context.Jobs
                .Include(j => j.JobPriority)
                .Include(j => j.LeadEngineer)
                .Include(j => j.Client)
                .Include(j => j.JobType)
                .Include(j => j.JobSubType)
                .Include(j => j.JobAttachments.Where(a=>a.IsActive))
                .FirstOrDefaultAsync(j => j.Id == jobId);

            // Load related data only if needed
            await _context.Entry(job).Collection(j => j.JobSessions).LoadAsync();
            await _context.Entry(job).Collection(j => j.JobParts).Query()
                .Include(jp => jp.Product).LoadAsync();
            await _context.Entry(job)
        .Collection(j => j.JobIssues)
        .Query()
        .Include(ji => ji.Asset)
        .Include(ji => ji.JobIssueAssets)
            .ThenInclude(a => a.Asset)
                .ThenInclude(a => a.AssetType)
        .LoadAsync();
            await _context.Entry(job)
          .Collection(j => j.JobMSs)
          .Query()
          .Include(jms => jms.MaintenanceSheet)
              .ThenInclude(ms => ms.MSFields.Where(f => f.IsActive))
                  .ThenInclude(msf => msf.MSFieldType)
          .Include(jms => jms.MSDatas)
          .Include(jms => jms.Asset)
              .ThenInclude(a => a.AssetType)
          .Where(jms =>
              jms.IsActive
              && !jms.IsDeleted
              && jms.MaintenanceSheet.IsActive)
          .LoadAsync();

            job.JobIssues = job.JobIssues
            .Where(ji =>
                ji.AssignedEngId == engineerId
                && ji.IsActive
                && !ji.IsDeleted)
            .ToList();

            return job;
        }



        public async Task<List<MaintenanceSheet>> GetMSsByAssetTypeId(int assetTypeId)
        {
            var msAssetTypes = await _context.MSAssetTypes
                .OrderByDescending(at => at.Id)
                .AsNoTracking()
                .Include(at=> at.MaintenanceSheet)
                .Where(
                at => at.AssetTypeId == assetTypeId
                && !at.IsDeleted
                && at.IsActive
                && at.AssetType.IsMSIncluded).ToListAsync();

            List<MaintenanceSheet> result = new List<MaintenanceSheet>();

            foreach (var m in msAssetTypes)
            {
                result.Add(m.MaintenanceSheet);
            }

            return result;
        }

        public async Task<bool> IsAlreadyCreated(
    int maintenanceSheetId,
    int jobId,
    int? assetId = null)
        {
            return await _context.JobMSs.AnyAsync(x =>
                x.MaintenanceSheetId == maintenanceSheetId
                && x.JobId == jobId
                && x.AssetId == assetId
                && x.IsActive
                && !x.IsDeleted);
        }
    }
}
