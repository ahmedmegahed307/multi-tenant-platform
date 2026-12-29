using MultiTenantPlatform.Domain.Models.Common;

namespace MultiTenantPlatform.Domain.Models.Entities
{
    public class JobMS : EntityBase, IMustHaveCompany
    {
        public required int JobId { get; set; }
        public required int MaintenanceSheetId { get; set; }
        public required int CompanyId { get; set; }
        public bool IsDeleted { get; set; } = false;
        public bool IsActive { get; set; } = true;
        public bool? IsCompleted { get; set; }
        public string? Source { get; set; }
        public int? AssetId { get; set; }
        public DateTimeOffset CreatedAt { get; set; } = DateTime.Now;
        public int? CreatedByUserId { get; set; }
        public virtual MaintenanceSheet MaintenanceSheet { get; set; }
        public virtual Asset? Asset { get; set; }

        public virtual Job Job { get; set; }
        public virtual ICollection<MSData> MSDatas { get; set; }
    }
}
