namespace MultiTenantPlatform.Application.DTOs
{
    public class JobQueryFilterDto
    {
        public DateTime? DateFrom { get; set; }
        public DateTime? DateTo { get; set; }
        public int? JobTypeId { get; set; }
        public int? JobSubTypeId { get; set; }
        public int? JobStatusId { get; set; }
        public int? JobPriorityId { get; set; }
        public int? ClientId { get; set; }
        public int? CompanyId { get; set; }
    }
}
