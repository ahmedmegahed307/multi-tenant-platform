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
    public class JobActionStatusRepository : Repository<JobActionStatus>, IJobActionStatusRepository
    {
        private AppDbContext? AppDbContext => _context as AppDbContext;
        public JobActionStatusRepository(AppDbContext context) : base(context)
        {
        }
    }
}
