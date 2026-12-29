using Microsoft.EntityFrameworkCore;
using MultiTenantPlatform.Infrastructure;
using MultiTenantPlatform.Domain.Repositories;
using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Infrastructure.Repositories
{
    public class MarketingRepository : IMarketingRepository
    {
        protected readonly DbContext _context;
        protected readonly DbSet<ContactUsMessage> _contactUsMessages;

        public MarketingRepository(AppDbContext context)
        {
            _context = context;
            _contactUsMessages = context.Set<ContactUsMessage>();
        }
        public async Task<ContactUsMessage> AddContactUsMessageAsync(ContactUsMessage entity)
        {
            var e = await _contactUsMessages.AddAsync(entity);
            return e.Entity;
        }
    }
}
