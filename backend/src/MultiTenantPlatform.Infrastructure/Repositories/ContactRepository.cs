using Microsoft.EntityFrameworkCore;
using MultiTenantPlatform.Domain.Repositories;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using MultiTenantPlatform.Infrastructure;
using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Infrastructure.Repositories
{
    public class ContactRepository : Repository<Contact>, IContactRepository
    {
        private AppDbContext? AppDbContext => _context as AppDbContext;

        public ContactRepository(AppDbContext context) : base(context)
        {
        }
        public async Task<IEnumerable<Contact>> GetAllContactsByClientId(int clientId, int companyId)
        {
            return await AppDbContext.Contacts.Where(a => a.ClientId == clientId && a.Client.CompanyId == companyId).ToListAsync();
        }

    }
}
