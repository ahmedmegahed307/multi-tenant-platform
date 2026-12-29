namespace MultiTenantPlatform.Application.DTOs
{
    public class JobStatusDto : EntityBaseDto
    {
        public string? Status { get; set; }
        public int? LeadEngineerId { get; set; }
        public List<int>? AssistantEngineersIds { get; set; }
        public string? CancelReason { get; set; }
        public DateTime? ScheduleDate { get; set; }

    }
}
