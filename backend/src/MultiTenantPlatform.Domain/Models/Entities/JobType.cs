using MultiTenantPlatform.Domain.Models.Common;

namespace MultiTenantPlatform.Domain.Models.Entities
{
    public class JobType : EntityBase, IActiveEntity, IMustHaveTenant
    {
        public required string Name { get; set; }
        public int TenantId { get; set; }
        public ICollection<JobSubType>? JobSubTypes { get; set; }
    }
}
