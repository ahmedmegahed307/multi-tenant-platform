using Microsoft.EntityFrameworkCore;
using MultiTenantPlatform.Infrastructure;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using MultiTenantPlatform.Domain.Repositories;
using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Infrastructure.Repositories
{
    public class SLARepository : Repository<SLA>, ISLARepository
    {
        private AppDbContext? AppDbContext => _context as AppDbContext;

        public SLARepository(AppDbContext context) : base(context)
        {
        }

    }
}
