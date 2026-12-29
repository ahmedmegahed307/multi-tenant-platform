namespace MultiTenantPlatform.Application.DTOs
{
    public class JobTypeDto : EntityBaseDto
    {
        public required string Name { get; set; }
        public int? CompanyId { get; set; }
        public int? CreatedByUserId { get; set; }
        public List<JobSubTypeDto>? JobSubTypes { get; set; }

    }
}
