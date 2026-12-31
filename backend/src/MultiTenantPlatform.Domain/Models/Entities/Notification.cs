using MultiTenantPlatform.Domain.Models.Common;
using System.ComponentModel.DataAnnotations;

namespace MultiTenantPlatform.Domain.Models.Entities
{
    public class Notification : EntityBase, IMustHaveTenant, IActiveEntity
    {
        public required string Message { get; set; }
        public bool? Seen { get; set; }

        public User CreatedByUser { get; set; }

        public int TenantId { get; set; }
        public Tenant Tenant { get; set; }

    }

}
