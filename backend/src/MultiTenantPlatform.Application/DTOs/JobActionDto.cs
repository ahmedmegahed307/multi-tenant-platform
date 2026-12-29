namespace MultiTenantPlatform.Application.DTOs
{
    public class JobActionDto : EntityBaseDto
    {

        public string? Source { get; set; }
        public DateTime? ActionDate { get; set; }
        public DateTimeOffset? CreatedAt { get; set; } = DateTimeOffset.Now;
        public string? Comments { get; set; }
        public int? ClientId { get; set; }
        public int? CreatedByUserId { get; set; }
        public int? JobActionTypeId { get; set; }
        public int? JobId { get; set; }
        public UserDto? CreatedByUser { get; set; }
        public JobActionTypeDto? JobActionType { get; set; }
    }

    public class JobActionTypeDto : EntityBaseDto
    {

        public string Name { get; set; }
        public string Code { get; set; }
    }
}
