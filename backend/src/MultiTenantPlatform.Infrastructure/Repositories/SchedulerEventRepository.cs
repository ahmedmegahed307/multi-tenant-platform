using MultiTenantPlatform.Infrastructure;
using MultiTenantPlatform.Domain.Repositories;
using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Infrastructure.Repositories
{
    public class SchedulerEventRepository : Repository<SchedulerEvent>, ISchedulerEventRepository
    {
        private AppDbContext? AppDbContext => _context as AppDbContext;

        public SchedulerEventRepository(AppDbContext context) : base(context)
        {
        }

    }
}
