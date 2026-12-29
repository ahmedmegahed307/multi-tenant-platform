using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace MultiTenantPlatform.Application.DTOs
{
    public class SLADto : EntityBaseDto
    {
        public int CompanyId { get; set; }
        public required string Priority { get; set; }
        public int? CompletionTimeTarget { get; set; } // In Minutes
    }
}
