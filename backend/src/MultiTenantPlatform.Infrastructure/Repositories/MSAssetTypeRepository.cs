using MultiTenantPlatform.Infrastructure;
using MultiTenantPlatform.Domain.Repositories;
using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Infrastructure.Repositories
{

    public class MSAssetTypeRepository : Repository<MSAssetType>, IMSAssetTypeRepository
    {
        private AppDbContext? AppDbContext => _context as AppDbContext;

        public MSAssetTypeRepository(AppDbContext context) : base(context)
        {
        }
    }
}

