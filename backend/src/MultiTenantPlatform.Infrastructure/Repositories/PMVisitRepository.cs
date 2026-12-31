using Microsoft.EntityFrameworkCore;
using MultiTenantPlatform.Infrastructure;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using MultiTenantPlatform.Domain.Repositories;
using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Infrastructure.Repositories
{
    public class PMVisitRepository
        : Repository<PMVisit>, IPMVisitRepository
    {
        public PMVisitRepository(AppDbContext context)
            : base(context)
        {
        }

        public async Task<List<PMVisit>> GetVisitsByPMLineIdAsync(
            int pmLineId,
            int tenantId)
        {
            return await _context.Set<PMVisit>()
                .IgnoreQueryFilters()
                .AsNoTracking()
                .Include(x => x.Job)
                .Where(x =>
                    x.PMLineId == pmLineId &&
                    x.TenantId == tenantId &&
                    !x.IsDeleted)
                .OrderBy(x => x.PlannedDate)
                .ThenBy(x => x.ExternalId)
                .ToListAsync();
        }

        public async Task<PMVisit?> GetVisitAsync(
            int id,
            int tenantId)
        {
            return await _context.Set<PMVisit>()
                .IgnoreQueryFilters()
                .AsTracking()
             .Include(x => x.PMLine)
                    .ThenInclude(x => x.ClientContract)
                    .ThenInclude(x => x.Client)
                .Include(x => x.PMLine)
                    .ThenInclude(x => x.JobSubType)
                .Include(x => x.Job)
                .FirstOrDefaultAsync(x =>
                    x.Id == id &&
                    x.TenantId == tenantId &&
                    !x.IsDeleted);
        }

        public async Task<List<PMVisit>> GetAllOccurrencesAsync(
            int pmLineId,
            int tenantId)
        {
            return await _context.Set<PMVisit>()
                .IgnoreQueryFilters()
                .AsTracking()
                .Include(x => x.Job)
                .Where(x =>
                    x.PMLineId == pmLineId &&
                    x.TenantId == tenantId)
                .OrderBy(x => x.OccurrenceDate)
                .ToListAsync();
        }

        public async Task<List<PMVisit>> GetVisitsByPeriodAsync(
            int tenantId,
            DateOnly dateFrom,
            DateOnly dateToExclusive)
        {
            return await _context.Set<PMVisit>()
                .IgnoreQueryFilters()
                .AsNoTracking()
               .Include(x => x.PMLine)
                    .ThenInclude(x => x.ClientContract)
                    .ThenInclude(x => x.Client)
                .Include(x => x.Job)
                .Where(x =>
                    x.TenantId == tenantId &&
                    x.IsActive &&
                    !x.IsDeleted &&
                    x.PlannedDate >= dateFrom &&
                    x.PlannedDate < dateToExclusive)
                .OrderBy(x => x.PlannedDate)
                .ThenBy(x => x.PMLineId)
                .ThenBy(x => x.ExternalId)
                .ToListAsync();
        }

        public async Task<Job?> GetGeneratedJobAsync(
            int pmVisitId,
            int tenantId)
        {
            return await _context.Set<Job>()
                .IgnoreQueryFilters()
                .AsNoTracking()
                .FirstOrDefaultAsync(x =>
                    x.PMVisitId == pmVisitId &&
                    x.TenantId == tenantId);
        }

        public async Task<List<int>> GetJobIssueAssetIdsAsync(
    int jobIssueId,
    int tenantId)
        {
            return await _context.Set<JobIssueAsset>()
                .IgnoreQueryFilters()
                .AsNoTracking()
                .Where(x =>
                    x.JobIssueId == jobIssueId &&
                    x.TenantId == tenantId &&
                    x.IsActive &&
                    !x.IsDeleted)
                .Select(x => x.AssetId)
                .ToListAsync();
        }
    }
}