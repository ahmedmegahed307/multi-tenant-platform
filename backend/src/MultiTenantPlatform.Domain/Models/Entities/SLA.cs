using MultiTenantPlatform.Domain.Models.Common;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using System.Timers;

namespace MultiTenantPlatform.Domain.Models.Entities
{
    public class SLA : EntityBase, IActiveEntity, IMustHaveCompany
    {
        public int CompanyId { get; set; }
        public required string Priority { get; set; }
        public int? CompletionTimeTarget { get; set; } // In Minutes
    }
}
