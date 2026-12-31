namespace MultiTenantPlatform.Application.DTOs
{
    public class TimeSheetFilterDto
    {
        public required int TenantId { get; set; }
        public DateTime? DateFrom { get; set; }
        public DateTime? DateTo { get; set; }
        public List<int>? EngineersId { get; set; }
    }
}
