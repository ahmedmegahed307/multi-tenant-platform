using MultiTenantPlatform.Infrastructure;
using MultiTenantPlatform.Domain.Repositories;
using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Infrastructure.Repositories
{
    public class ContactUsMessageRepository : Repository<ContactUsMessage>, IContactUsMessageRepository
    {
        private AppDbContext? AppDbContext => _context as AppDbContext;
        public ContactUsMessageRepository(AppDbContext context) : base(context) { }
    }
}
