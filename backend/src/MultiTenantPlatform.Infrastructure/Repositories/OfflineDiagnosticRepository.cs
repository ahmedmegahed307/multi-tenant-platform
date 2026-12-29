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
    public class OfflineDiagnosticRepository : Repository<OfflineDiagnostic>, IOfflineDiagnosticRepository
    {
        private AppDbContext? AppDbContext => _context as AppDbContext;
        public OfflineDiagnosticRepository(AppDbContext context) : base(context)
        {
        }
    }
}
