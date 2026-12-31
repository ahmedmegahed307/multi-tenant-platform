using MultiTenantPlatform.Domain.Models.Common;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace MultiTenantPlatform.Domain.Models.Entities
{
    public class JobIssueAsset : EntityBase,IMustHaveTenant, IActiveEntity
    {
        public int TenantId { get; set; }
        public int JobIssueId { get; set; }
        public int AssetId { get; set; }

        public virtual  JobIssue? JobIssue { get; set; }
        public virtual  Asset? Asset { get; set; }
    }
}
