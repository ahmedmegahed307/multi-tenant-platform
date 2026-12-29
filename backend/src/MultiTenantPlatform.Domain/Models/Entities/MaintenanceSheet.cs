using MultiTenantPlatform.Domain.Models.Common;

namespace MultiTenantPlatform.Domain.Models.Entities
{
    public class MaintenanceSheet : EntityBase, IMustHaveCompany, IActiveEntity
    {
        public required string Name { get; set; }
        public string? Description { get; set; }
        public bool IsMandatory { get; set; }
        public string VisibleOn { get; set; }
        public DateTime LastModifiedOn { get; set; }
        public int? PreviousId { get; set; }
        public int CompanyId { get; set; }
        public virtual Company Company { get; set; }
        public virtual ICollection<MSField> MSFields { get; set; }
        public virtual ICollection<MSJobSubType> MSJobSubTypes { get; set; }
        public virtual ICollection<JobMS> JobMSs { get; set; }
        public virtual ICollection<MSData> MSDatas { get; set; }
    }
}
