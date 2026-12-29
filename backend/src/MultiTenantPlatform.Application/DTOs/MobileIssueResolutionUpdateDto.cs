namespace MultiTenantPlatform.Application.DTOs
{
    public class MobileIssueResolutionUpdateDto
    {
        public required int IssueId { get; set; }
        public required int SessionId { get; set; }
        public required int UserId { get; set; }
        public int? Resolved { get; set; }
        public required string Resolution { get; set; }
    }
}
