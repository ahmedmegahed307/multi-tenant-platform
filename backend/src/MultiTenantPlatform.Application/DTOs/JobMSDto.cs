namespace MultiTenantPlatform.Application.DTOs
{
    public class JobMSDto : EntityBaseDto
    {
        public int CompanyId { get; set; }
        public int JobId { get; set; }
        public int? AssetId { get; set; }
        public int MaintenanceSheetId { get; set; }
        public DateTimeOffset CreatedAt { get; set; }
        public int CreatedByUserId { get; set; }
        public MaintenanceSheetDto? MaintenanceSheet { get; set; }
        public List<MSDataDto>? MSDatas { get; set; }
        public string? Source { get; set; }
        public bool IsCompleted { get; set; }

    }
}
