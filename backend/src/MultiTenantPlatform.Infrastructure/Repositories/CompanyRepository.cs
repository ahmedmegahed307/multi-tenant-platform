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
    public class CompanyRepository : Repository<Company>, ICompanyRepository
    {
        private AppDbContext? AppDbContext => _context as AppDbContext;

        public CompanyRepository(AppDbContext context) : base(context)
        {
        }

    }
}
