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
    public class JobClosingDelayRepository : Repository<JobClosingDelay>, IJobClosingDelayRepository
    {
        private AppDbContext? AppDbContext => _context as AppDbContext;

        public JobClosingDelayRepository(AppDbContext context) : base(context)
        {
        }

    }
}
