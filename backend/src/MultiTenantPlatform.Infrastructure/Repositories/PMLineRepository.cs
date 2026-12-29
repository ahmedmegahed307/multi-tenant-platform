using Microsoft.EntityFrameworkCore;
using MultiTenantPlatform.Infrastructure;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using MultiTenantPlatform.Domain.Repositories;
using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Infrastructure.Repositories
{
    public class PMLineRepository
        : Repository<PMLine>, IPMLineRepository
    {
        public PMLineRepository(AppDbContext context)
            : base(context)
        {
        }

        private IQueryable<PMLine> GetLineQuery(int companyId)
        {
            return _context.Set<PMLine>()
                .IgnoreQueryFilters()
                .Where(x =>
                    x.CompanyId == companyId &&
                    !x.IsDeleted)
                .Include(x => x.ClientContract)
                .Include(x => x.JobSubType)
                .Include(x => x.PMLineAssets
                    .Where(a =>
                        a.CompanyId == companyId &&
                        a.IsActive &&
                        !a.IsDeleted &&
                        a.Asset.CompanyId == companyId))
                    .ThenInclude(a => a.Asset)
                    .ThenInclude(a => a.AssetType);
        }

        public async Task<List<PMLine>> GetLinesByContractIdAsync(
            int clientContractId,
            int companyId)
        {
            return await GetLineQuery(companyId)
                .AsNoTracking()
                .Where(x =>
                    x.ClientContractId == clientContractId &&
                    !x.ClientContract.IsDeleted)
                .OrderBy(x => x.ExternalId)
                .ToListAsync();
        }

        public async Task<PMLine?> GetLineAsync(
            int id,
            int companyId)
        {
            return await GetLineQuery(companyId)
                .AsTracking()
                .FirstOrDefaultAsync(x =>
                    x.Id == id &&
                    !x.ClientContract.IsDeleted);
        }

        public async Task<List<PMLineAsset>> GetAssetLinksAsync(
            int pmLineId,
            int companyId)
        {
            return await _context.Set<PMLineAsset>()
                .IgnoreQueryFilters()
                .AsTracking()
                .Where(x =>
                    x.PMLineId == pmLineId &&
                    x.CompanyId == companyId)
                .ToListAsync();
        }

        public async Task<int> GetLastExternalIdAsync(
            int clientContractId,
            int companyId)
        {
            var lastExternalId = await _context.Set<PMLine>()
                .IgnoreQueryFilters()
                .Where(x =>
                    x.ClientContractId == clientContractId &&
                    x.CompanyId == companyId)
                .MaxAsync(x => (int?)x.ExternalId);

            return lastExternalId ?? 0;
        }

        public async Task<List<int>> GetPlanningLineIdsAsync(
    int companyId,
    DateOnly throughDate)
        {
            return await _context.Set<PMLine>()
                .IgnoreQueryFilters()
                .AsNoTracking()
                .Where(x =>
                    x.CompanyId == companyId &&
                    x.IsActive &&
                    !x.IsDeleted &&
                    x.ClientContract.CompanyId == companyId &&
                    x.ClientContract.IsActive &&
                    !x.ClientContract.IsDeleted &&
                    x.ClientContract.Client.CompanyId == companyId &&
                    x.ClientContract.Client.IsActive &&
                    !x.ClientContract.Client.IsDeleted &&
                    x.FirstServiceDate <= throughDate &&
                    x.ClientContract.StartDate <= throughDate)
                .Select(x => x.Id)
                .ToListAsync();
        }
    }
}