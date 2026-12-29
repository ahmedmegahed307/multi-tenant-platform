namespace MultiTenantPlatform.Application.DTOs
{
    public class JobIssueDto : EntityBaseDto
    {
        public int JobId { get; set; }
        public int? AssetId { get; set; }
        public int? JobSessionId { get; set; }
        public string? Description { get; set; }
        public DateTime? ModifiedDate { get; set; }
        public bool Resolved { get; set; }
        public string? Resolution { get; set; }
        public int? Duration { get; set; }
        public int? AssignedEngId { get; set; }
        public int? ResolvedEngId { get; set; }
        public string CreatedOn { get; set; } = "admin";
        public required string JobIssuePriority { get; set; }
        public AssetDto? Asset { get; set; }
        public  UserDto? AssignedEng { get; set; }
        public  UserDto? ResolvedEng { get; set; }
        public  JobSessionDto? JobSession { get; set; }
        public List<int>? AssetIds { get; set; }

        public List<AssetDto> Assets { get; set; } = new();

    }


}
