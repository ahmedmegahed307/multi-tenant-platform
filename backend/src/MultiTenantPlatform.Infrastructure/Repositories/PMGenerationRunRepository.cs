using Microsoft.EntityFrameworkCore;
using MultiTenantPlatform.Infrastructure;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using MultiTenantPlatform.Domain.Repositories;
using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Infrastructure.Repositories
{
    public class PMGenerationRunRepository
        : Repository<PMGenerationRun>,
          IPMGenerationRunRepository
    {
        public PMGenerationRunRepository(AppDbContext context)
            : base(context)
        {
        }

        public async Task<PMGenerationRun?> GetRunAsync(
            int id,
            int companyId,
            bool tracking = false)
        {
            var query = _context.Set<PMGenerationRun>()
                .IgnoreQueryFilters()
                .Include(x => x.Items
                    .Where(i => i.CompanyId == companyId))
                .Where(x =>
                    x.Id == id &&
                    x.CompanyId == companyId);

            return await (tracking
                    ? query.AsTracking()
                    : query.AsNoTracking())
                .FirstOrDefaultAsync();
        }

        public async Task<PMGenerationRunItem?> GetItemAsync(
            int runId,
            int itemId,
            int companyId)
        {
            return await _context.Set<PMGenerationRunItem>()
                .IgnoreQueryFilters()
                .AsTracking()
                .FirstOrDefaultAsync(x =>
                    x.Id == itemId &&
                    x.PMGenerationRunId == runId &&
                    x.CompanyId == companyId);
        }

        public async Task<List<PMGenerationRun>> GetHistoryAsync(
            int companyId,
            int? year = null,
            int? month = null)
        {
            var query = _context.Set<PMGenerationRun>()
                .IgnoreQueryFilters()
                .AsNoTracking()
                .Where(x => x.CompanyId == companyId)
                .Include(x => x.Items
                    .Where(i => i.CompanyId == companyId))
                .AsQueryable();

            if (year.HasValue)
            {
                query = query.Where(x => x.Year == year.Value);
            }

            if (month.HasValue)
            {
                query = query.Where(x => x.Month == month.Value);
            }

            return await query
                .OrderByDescending(x => x.StartedAt)
                .ThenByDescending(x => x.Id)
                .Take(50)
                .AsSplitQuery()
                .ToListAsync();
        }
    }
}