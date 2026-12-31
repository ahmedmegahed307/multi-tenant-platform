using Microsoft.EntityFrameworkCore;
using MultiTenantPlatform.Infrastructure;
using MultiTenantPlatform.Domain.Repositories;
using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Infrastructure.Repositories
{
    public class UserRepository : Repository<User>, IUserRepository
    {
        private AppDbContext? AppDbContext => _context as AppDbContext;

        public UserRepository(AppDbContext context) : base(context)
        {
        }
        public async Task<IEnumerable<User>> GetAllUsers(bool isActive, int tenantId)
        {
           return await AppDbContext.Users.Where(x => x.IsActive == isActive && x.TenantId == tenantId && (x.UserRoleId ==1 || x.UserRoleId == 3)).ToListAsync();
        }
        public async Task<IEnumerable<User>> GetEngineers(bool isActive, int tenantId)
        {
            //TODO: enum to be used
            return await AppDbContext.Users.Where(x => x.UserRole.Id ==3&& x.IsActive == isActive && x.TenantId == tenantId).ToListAsync();
        }

        
        public User? GetById(int id) => AppDbContext.Users.Where(x => x.Id == id)
               .Include(x => x.UserRole)
               .FirstOrDefault();
        public async Task<User> GetEngineerByName(string name, int tenantId)
        {
            //TODO: enum to be used
            var exactMatch = await AppDbContext?.Users.FirstOrDefaultAsync(c =>
             (c.FirstName.ToLower() == name.ToLower() || c.LastName.ToLower() == name.ToLower()) &&
          c.TenantId == tenantId &&
          c.UserRoleId ==3);

            if (exactMatch != null)
            {
                return exactMatch;
            }

            // If no exact match is found, try to find a partial match (contains) in the first name or last name.
            var partialMatch = await AppDbContext?.Users.FirstOrDefaultAsync(c =>
         (c.FirstName.ToLower().Contains(name.ToLower()) || c.LastName.ToLower().Contains(name.ToLower())) &&
         c.TenantId == tenantId &&
         c.UserRoleId == 3);

            if (partialMatch != null)
            {
                return partialMatch;
            }

            // If no partial match is found, try to find a similar sounding name in the first name or last name.
            var similarUser = await AppDbContext?.Users.FirstOrDefaultAsync(c =>
         (AppDbContext.SoundsLike(c.FirstName.ToLower()) == AppDbContext.SoundsLike(name.ToLower()) ||
          AppDbContext.SoundsLike(c.LastName.ToLower()) == AppDbContext.SoundsLike(name.ToLower())) &&
          c.TenantId == tenantId &&
         c.UserRoleId == 3);

            if (similarUser != null)
            {
                return similarUser;
            }

            // If no match is found in any condition, return null.
            return null;

        }
        public async Task<User?> GetByConfirmationTokenAsync(string token)
        {
            return await AppDbContext!.Users.Include(u=>u.Tenant).FirstOrDefaultAsync(u => u.GeneratedPassword == token);
        }

        
    }
}
