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
    
    public class EngineerLocationRepository : Repository<EngineerLocation>, IEngineerLocationRepository 
    {
        private AppDbContext? AppDbContext => _context as AppDbContext;

        public EngineerLocationRepository(AppDbContext context) : base(context)
        {
        }

    }
}
