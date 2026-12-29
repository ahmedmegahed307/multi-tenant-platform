using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace MultiTenantPlatform.Application.DTOs
{
    public class ResizeJobDto
    {
        public int JobId{get; set; }
        public int EstimatedDuration { get; set; }
    }
}
