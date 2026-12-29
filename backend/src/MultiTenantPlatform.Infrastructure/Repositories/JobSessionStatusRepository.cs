using MultiTenantPlatform.Infrastructure;
using MultiTenantPlatform.Domain.Repositories;
using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Infrastructure.Repositories
{
    public class JobSessionStatusRepository : Repository<JobSessionStatus>, IJobSessionStatusRepository
    {
        private AppDbContext? AppDbContext => _context as AppDbContext;
        public JobSessionStatusRepository(AppDbContext context) : base(context)
        {
        }
    }
}
