using MultiTenantPlatform.Infrastructure;
using MultiTenantPlatform.Domain.Repositories;
using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Infrastructure.Repositories
{
    public class AssetTypeRepository : Repository<AssetType>, IAssetTypeRepository
    {
        private AppDbContext? AppDbContext => _context as AppDbContext;

        public AssetTypeRepository(AppDbContext context) : base(context)
        {
        }
    }
}
