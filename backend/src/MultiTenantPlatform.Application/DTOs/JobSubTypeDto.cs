namespace MultiTenantPlatform.Application.DTOs
{
    public class JobSubTypeDto : EntityBaseDto
    {
        public required string Name { get; set; }
        public int? JobTypeId { get; set; }
        public int? CompanyId { get; set; }
        public JobTypeDto? JobType { get; set; }
    }
  

}
