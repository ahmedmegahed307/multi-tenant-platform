using MultiTenantPlatform.Domain.Models.Common;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using System.Timers;

namespace MultiTenantPlatform.Domain.Models.Entities
{
    public class SLA : EntityBase, IActiveEntity, IMustHaveTenant
    {
        public int TenantId { get; set; }
        public required string Priority { get; set; }
        public int? CompletionTimeTarget { get; set; } // In Minutes
    }
}
