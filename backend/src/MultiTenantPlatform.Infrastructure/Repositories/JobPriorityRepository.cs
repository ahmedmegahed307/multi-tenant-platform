using Microsoft.EntityFrameworkCore;
using MultiTenantPlatform.Infrastructure;
using MultiTenantPlatform.Domain.Repositories;
using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Infrastructure.Repositories
{
    public class JobPriorityRepository : Repository<JobPriority>, IJobPriorityRepository
    {
        private AppDbContext? AppDbContext => _context as AppDbContext;

        public JobPriorityRepository(AppDbContext context) : base(context)
        {
        }
        public async Task<JobPriority> GetJobPriorityByName(string name)
        {
            var exactMatch = await AppDbContext?.JobPriorities.FirstOrDefaultAsync(c => c.Name.ToLower() == name.ToLower());

            if (exactMatch != null)
            {
                return exactMatch;
            }

            // If no exact match is found, try to find a partial match (contains).
            var partialMatch = await AppDbContext?.JobPriorities.FirstOrDefaultAsync(c => c.Name.ToLower().Contains(name.ToLower()));

            if (partialMatch != null)
            {
                return partialMatch;
            }

            // If no partial match is found, try to find a similar sounding name.
            var similarPriority = await AppDbContext?.JobPriorities.FirstOrDefaultAsync(c => AppDbContext.SoundsLike(c.Name.ToLower()) == AppDbContext.SoundsLike(name.ToLower()));

            if (similarPriority != null)
            {
                return similarPriority;
            }

            // If no match is found in any condition, return null.
            return null;
        }
    }
}
