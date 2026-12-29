using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace MultiTenantPlatform.Application.DTOs
{
    public class JobClosingDelayDto : EntityBaseDto
    {
        public required string Reason { get; set; }
        public required int CompanyId { get; set; }
    }
}
