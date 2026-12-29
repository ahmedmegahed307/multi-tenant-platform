using MultiTenantPlatform.Domain.Models.Common;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace MultiTenantPlatform.Domain.Models.Entities
{
    public class JobClosingDelay : EntityBase, IActiveEntity
    {
        public required string Reason { get; set; }
        public required int CompanyId { get;set; }
    }
}
