using MultiTenantPlatform.Domain.Models.Entities;
using MultiTenantPlatform.Domain.Repositories;

namespace MultiTenantPlatform.Infrastructure.Repositories
{
    public class AddressRepository : Repository<Address>, IAddressRepository
    {
        private AppDbContext? AppDbContext => _context as AppDbContext;

        public AddressRepository(AppDbContext context) : base(context)
        {
        }

    }
}
