using MultiTenantPlatform.Domain.Models.Common;
using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace MultiTenantPlatform.Domain.Models.Entities
{
    public class MSAssetType : EntityBase
    {
        [Required]
        public int AssetTypeId { get; set; }

        [Required]
        public int MaintenanceSheetId { get; set; }
        public virtual AssetType AssetType { get; set; }
        public virtual MaintenanceSheet MaintenanceSheet { get; set; }
    }
}
