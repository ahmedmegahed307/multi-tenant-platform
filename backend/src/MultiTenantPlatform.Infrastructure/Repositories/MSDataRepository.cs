using MultiTenantPlatform.Infrastructure;
using MultiTenantPlatform.Domain.Repositories;
using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Infrastructure.Repositories
{
    public class MSDataRepository : Repository<MSData>, IMSDataRepository
    {
        private AppDbContext? AppDbContext => _context as AppDbContext;

        public MSDataRepository(AppDbContext context) : base(context)
        {
        }

    }
}
