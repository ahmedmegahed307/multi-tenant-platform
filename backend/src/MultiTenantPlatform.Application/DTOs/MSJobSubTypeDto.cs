using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace MultiTenantPlatform.Application.DTOs
{
    public class MSJobSubTypeDto : EntityBaseDto
    {
        public int JobSubTypeId { get; set; }

        public int MaintenanceSheetId { get; set; }
    }
}
