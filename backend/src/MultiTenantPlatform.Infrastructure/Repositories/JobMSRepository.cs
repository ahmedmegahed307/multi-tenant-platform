using Microsoft.EntityFrameworkCore;
using MultiTenantPlatform.Infrastructure;
using MultiTenantPlatform.Domain.Repositories;
using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Infrastructure.Repositories
{
    public class JobMSRepository : Repository<JobMS>, IJobMSRepsitory
    {
        private AppDbContext? AppDbContext => _context as AppDbContext;

        public JobMSRepository(AppDbContext context) : base(context)
        {
        }

        public async Task<IEnumerable<JobMS>> GetAllAsync(int jobId)
        {
            return await AppDbContext!.JobMSs
                .Where(x => x.JobId == jobId
                    && x.IsActive
                    && !x.IsDeleted
                    && x.MaintenanceSheet.IsActive)
                .Include(x => x.MaintenanceSheet)
                .Include(x => x.Asset)
                    .ThenInclude(a => a.AssetType)
                .ToListAsync();
        }

        public async Task<bool> AreAllJobMSsValid(int jobId)
        {
            return await AppDbContext!.JobMSs
                .Where(jms => jms.JobId == jobId
                    && jms.IsActive
                    && !jms.IsDeleted
                    && jms.MaintenanceSheet.IsActive)
                .AllAsync(jms => jms.IsCompleted == true
                    || !jms.MaintenanceSheet.IsMandatory);
        }
    }
}
