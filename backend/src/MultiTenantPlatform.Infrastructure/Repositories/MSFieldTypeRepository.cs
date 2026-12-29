using MultiTenantPlatform.Infrastructure;
using MultiTenantPlatform.Domain.Repositories;
using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Infrastructure.Repositories
{
    public class MSFieldTypeRepository : Repository<MSFieldType>, IMSFieldTypeRepository
    {
        private AppDbContext? AppDbContext => _context as AppDbContext;

        public MSFieldTypeRepository(AppDbContext context) : base(context)
        {
        }

    }
}
