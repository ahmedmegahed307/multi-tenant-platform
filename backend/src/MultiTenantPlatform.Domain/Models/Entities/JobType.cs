using MultiTenantPlatform.Domain.Models.Common;

namespace MultiTenantPlatform.Domain.Models.Entities
{
    public class JobType : EntityBase, IActiveEntity, IMustHaveCompany
    {
        public required string Name { get; set; }
        public int CompanyId { get; set; }
        public ICollection<JobSubType>? JobSubTypes { get; set; }
    }
}
