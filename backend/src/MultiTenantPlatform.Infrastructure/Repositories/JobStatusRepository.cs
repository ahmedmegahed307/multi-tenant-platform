using Microsoft.EntityFrameworkCore;
using MultiTenantPlatform.Infrastructure;
using MultiTenantPlatform.Domain.Repositories;
using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Infrastructure.Repositories
{
    public class JobStatusRepository : Repository<JobStatus>, IJobStatusRepository
    {
        private AppDbContext? AppDbContext => _context as AppDbContext;

        public JobStatusRepository(AppDbContext context) : base(context)
        {
        }

        public async Task<JobStatus> GetJobStatusByName(string name)
        {
            var exactMatch = await AppDbContext?.JobStatuses.FirstOrDefaultAsync(c => c.Status.ToLower() == name.ToLower());

            if (exactMatch != null)
            {
                return exactMatch;
            }

            // If no exact match is found, try to find a partial match (contains).
            var partialMatch = await AppDbContext?.JobStatuses.FirstOrDefaultAsync(c => c.Status.ToLower().Contains(name.ToLower()));

            if (partialMatch != null)
            {
                return partialMatch;
            }

            // If no partial match is found, try to find a similar sounding name.
            var similarStatus = await AppDbContext?.JobStatuses.FirstOrDefaultAsync(c => AppDbContext.SoundsLike(c.Status.ToLower()) == AppDbContext.SoundsLike(name.ToLower()));

            if (similarStatus != null)
            {
                return similarStatus;
            }

            // If no match is found in any condition, return null.
            return null;
        }
    }
}
