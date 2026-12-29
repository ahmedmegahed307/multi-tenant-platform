using MultiTenantPlatform.Infrastructure;
using MultiTenantPlatform.Domain.Repositories;
using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Infrastructure.Repositories
{
    public class MSRepository : Repository<MaintenanceSheet>, IMSRepository
    {
        private AppDbContext? AppDbContext => _context as AppDbContext;

        public MSRepository(AppDbContext context) : base(context)
        {
        }

    }
}
