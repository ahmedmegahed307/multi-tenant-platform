using Microsoft.EntityFrameworkCore;
using MultiTenantPlatform.Infrastructure;
using MultiTenantPlatform.Domain.Repositories;
using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Infrastructure.Repositories
{
    public class JobActionRepository : IJobActionRepository
    {
        private readonly AppDbContext _context;

        public JobActionRepository(AppDbContext context)
        {
            _context = context;
        }

        public async Task<JobAction> AddAsync(JobAction jobAction)
        {
            var addedJobAction = (await _context.JobActions.AddAsync(jobAction)).Entity;
            await _context.SaveChangesAsync();
            return addedJobAction;
        }

        public async Task<IEnumerable<JobAction>> GetAllAsync(int? jobId, int? companyId)
        {
            if (jobId != null)
            {
                return await _context.JobActions.Where(x => x.JobId == jobId).Include(a => a.CreatedByUser).Include(a => a.JobActionType).OrderByDescending(a => a.Id).ToListAsync();

            }
            else
            {
                return await _context.JobActions.Where(x => x.Job.CompanyId == companyId).Include(a => a.CreatedByUser).Include(a => a.JobActionType).OrderByDescending(a => a.Id).ToListAsync();

            }
        }
    }
}
