namespace MultiTenantPlatform.Application.DTOs
{
	public class MobileJobIssueDto : EntityBaseDto
    {
        public int JobId { get; set; }
        public int AssetId { get; set; }
        public int JobSessionId { get; set; }
        public string? Description { get; set; }
        public DateTime? ModifiedDate { get; set; }
        public bool Resolved { get; set; }
        public required string JobIssuePriority { get; set; }
    }
}

