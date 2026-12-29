using MultiTenantPlatform.Infrastructure;
using MultiTenantPlatform.Domain.Repositories;
using MultiTenantPlatform.Domain.Models.Entities;


namespace MultiTenantPlatform.Infrastructure.Repositories
{
    public class UserRoleRepository : Repository<UserRole>, IUserRoleRepository
    {
        private AppDbContext? AppDbContext => _context as AppDbContext;

        public UserRoleRepository(AppDbContext context) : base(context)
        {
        }

    }
}
