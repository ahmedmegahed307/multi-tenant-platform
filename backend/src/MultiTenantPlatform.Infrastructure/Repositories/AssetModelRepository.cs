using MultiTenantPlatform.Infrastructure;
using MultiTenantPlatform.Domain.Repositories;
using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Infrastructure.Repositories
{
    public class AssetModelRepository : Repository<AssetModel>, IAssetModelRepository
    {
        private AppDbContext? AppDbContext => _context as AppDbContext;

        public AssetModelRepository(AppDbContext context) : base(context)
        {
        }
    }
}
