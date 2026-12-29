using Microsoft.EntityFrameworkCore;
using MultiTenantPlatform.Infrastructure;
using MultiTenantPlatform.Domain.Repositories;
using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Infrastructure.Repositories
{

    public class PartRepository : Repository<JobPart>, IPartRepository
    {
        private AppDbContext? AppDbContext => _context as AppDbContext;

        public PartRepository(AppDbContext context) : base(context)
        {
        }
        public async Task<IEnumerable<JobPart>> GetAllAsync(int jobId)
        {
            var sessions = await AppDbContext!.JobParts
              .Include(j => j.Product)
              .Where(j => j.JobId == jobId && j.IsActive)
              .ToListAsync();
            return sessions;
        }

    }
}
