using MultiTenantPlatform.Domain.Models.Common;

namespace MultiTenantPlatform.Domain.Models.Entities
{
    public class JobIssue : EntityBase, IActiveEntity
    {
        public int JobId { get; set; }
        public int? JobSessionId { get; set; }
        public int? AssetId { get; set; }
        public string? Description { get; set; }
        public DateTime? ModifiedDate { get; set; }
        public int? Resolved { get; set; }
        public string? Resolution { get; set; }
        public int? Duration { get; set; }
        public string? CreatedOn { get; set; } = "admin";
        public string? JobIssuePriority { get; set; }
        public int? AssignedEngId { get; set; }
        public int? ResolvedEngId { get; set; }
        public virtual Asset? Asset { get; set; }
        public virtual Job? Job { get; set; }
        public virtual JobSession? JobSession { get; set; }
        public virtual User? AssignedEng { get; set; }
        public virtual User? ResolvedEng { get; set; }
        public virtual ICollection<JobIssueAsset> JobIssueAssets{ get; set; } = new HashSet<JobIssueAsset>();
    }
}
