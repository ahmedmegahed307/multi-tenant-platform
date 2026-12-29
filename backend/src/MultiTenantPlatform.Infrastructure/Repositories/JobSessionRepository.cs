using Microsoft.EntityFrameworkCore;
using MultiTenantPlatform.Infrastructure;
using MultiTenantPlatform.Domain.Repositories;
using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Infrastructure.Repositories
{
    public class JobSessionRepository : Repository<JobSession>, IJobSessionRepository
    {
        private AppDbContext? AppDbContext => _context as AppDbContext;
        public JobSessionRepository(AppDbContext context) : base(context)
        {
        }

        public async Task<IEnumerable<JobSession>> GetAllAsync(int jobId)
        {
            var sessions = await AppDbContext!.JobSessions
              .Include(j => j.EngineerAssigned)
              .Include(j => j.JobSessionStatus)
              .Where(j => j.JobId == jobId && j.IsActive)
              .ToListAsync();
            return sessions;
        }
    }
}
