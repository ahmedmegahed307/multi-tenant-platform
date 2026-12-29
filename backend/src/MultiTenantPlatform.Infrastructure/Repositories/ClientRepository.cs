using Microsoft.EntityFrameworkCore;
using MultiTenantPlatform.Infrastructure;
using MultiTenantPlatform.Domain.Repositories;
using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Infrastructure.Repositories
{
    public class ClientRepository : Repository<Client>, IClientRepository
    {
        private AppDbContext? AppDbContext => _context as AppDbContext;

        public ClientRepository(AppDbContext context) : base(context)
        {
        }

        public async Task<Client> GetByName(string name, int companyId)
        {

            var client = await AppDbContext?.Clients.FirstOrDefaultAsync(c => c.Name.ToLower() == name.ToLower() && c.CompanyId == companyId)!;

            if (client != null)
            {
                return client;
            }

            // If no exact match is found, try to find a client with a similar sounding name.
            var similarClient = await AppDbContext?.Clients.FirstOrDefaultAsync(c => AppDbContext.SoundsLike(c.Name.ToLower()) == AppDbContext.SoundsLike(name.ToLower()) && c.CompanyId == companyId)!;

            if (similarClient != null)
            {
                return similarClient;
            }

            // If no match is found using similarity, fall back to a simple substring containment check.
            var substringMatch = await AppDbContext?.Clients.FirstOrDefaultAsync(c => c.Name.ToLower().Contains(name.ToLower()) && c.CompanyId == companyId)!;

            if (substringMatch != null)
            {
                return substringMatch;
            }

            // If no match is found in any condition, return 0.
            return null;


        }

        public async Task<Client> GetByIdAsync(int id)
        {
            if (AppDbContext == null)
                throw new InvalidOperationException("Database context is not available.");

            var client = await AppDbContext.Clients
                .Include(c => c.Contacts.Where(c => c.IsActive))
                .Include(c => c.Assets.Where(a => a.IsActive))
                .SingleOrDefaultAsync(c => c.Id == id);

            return client;
        }

    }
}
