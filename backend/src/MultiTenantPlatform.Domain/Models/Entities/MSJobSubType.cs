using MultiTenantPlatform.Domain.Models.Common;
using System.ComponentModel.DataAnnotations;

namespace MultiTenantPlatform.Domain.Models.Entities
{
    public class MSJobSubType : EntityBase
    {

        [Required]
        public int JobSubTypeId { get; set; }

        [Required]
        public int MaintenanceSheetId { get; set; }
        public virtual JobSubType JobSubType { get; set; }
        public virtual MaintenanceSheet MaintenanceSheet { get; set; }
    }
}
