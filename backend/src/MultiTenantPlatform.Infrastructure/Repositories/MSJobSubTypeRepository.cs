using MultiTenantPlatform.Infrastructure;
using MultiTenantPlatform.Domain.Repositories;
using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Infrastructure.Repositories
{

    public class MSJobSubTypeRepository : Repository<MSJobSubType>, IMSJobSubTypeRepository
    {
        private AppDbContext? AppDbContext => _context as AppDbContext;

        public MSJobSubTypeRepository(AppDbContext context) : base(context)
        {
        }
    }
}
