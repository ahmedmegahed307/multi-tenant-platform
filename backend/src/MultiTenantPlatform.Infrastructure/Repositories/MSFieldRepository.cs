using MultiTenantPlatform.Infrastructure;
using MultiTenantPlatform.Domain.Repositories;
using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Infrastructure.Repositories
{
    public class MSFieldRepository : Repository<MSField>, IMSFieldRepository
    {
        private AppDbContext? AppDbContext => _context as AppDbContext;

        public MSFieldRepository(AppDbContext context) : base(context)
        {
        }

    }
}
