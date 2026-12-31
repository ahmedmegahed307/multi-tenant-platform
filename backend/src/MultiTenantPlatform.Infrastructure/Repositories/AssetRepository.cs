using Microsoft.EntityFrameworkCore;
using MultiTenantPlatform.Infrastructure;
using MultiTenantPlatform.Domain.Repositories;
using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Infrastructure.Repositories
{
    public class AssetRepository : Repository<Asset>, IAssetRepository
    {
        private AppDbContext? AppDbContext => _context as AppDbContext;

        public AssetRepository(AppDbContext context) : base(context)
        {
        }
        public async Task<IEnumerable<Asset>> GetAllByClientId(int clientId, int tenantId)
        {
            return await AppDbContext!.Assets.Where(a => a.ClientId == clientId && a.TenantId == tenantId && a.IsActive).Include(a=>a.AssetType).ToListAsync();
        }
        
    }
}
