using MultiTenantPlatform.Domain.Models.Entities;
using MultiTenantPlatform.Domain.Repositories;

namespace MultiTenantPlatform.Infrastructure.Repositories
{
    public class AssetManufacturerRepository : Repository<AssetManufacturer>, IAssetManufacturerRepository
    {
        private AppDbContext? AppDbContext => _context as AppDbContext;

        public AssetManufacturerRepository(AppDbContext context) : base(context)
        {
        }
    }
}
