using Microsoft.EntityFrameworkCore;
using MultiTenantPlatform.Infrastructure;
using MultiTenantPlatform.Domain.Repositories;
using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Infrastructure.Repositories
{

    public class IssueRepository : Repository<JobIssue>, IIssueRepository
    {
        private AppDbContext? AppDbContext => _context as AppDbContext;

        public IssueRepository(AppDbContext context) : base(context)
        {
        }

        public async Task<IEnumerable<JobIssue>> GetAllAsync(int jobId)
        {
            return await AppDbContext!.JobIssues
                .Include(j => j.AssignedEng)
                .Include(j => j.Asset)
                .Include(j => j.JobIssueAssets)
                    .ThenInclude(a => a.Asset)
                        .ThenInclude(a => a.AssetType)
                .Where(j => j.JobId == jobId
                    && j.IsActive
                    && !j.IsDeleted)
                .ToListAsync();
        }


        public async Task<bool> AreAllIssuesResolved(int jobId, int engineerId)
        {
            return await AppDbContext!.JobIssues
                                 .Where(ji => ji.JobId == jobId && ji.AssignedEngId == engineerId)
                                 .AllAsync(ji => ji.Resolution != null);
        }
    }
}
