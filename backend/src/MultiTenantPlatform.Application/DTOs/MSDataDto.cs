namespace MultiTenantPlatform.Application.DTOs
{
    public class MSDataDto : EntityBaseDto
    {
        public required int JobMSId { get; set; }
        public required int MSFieldId { get; set; }
        public string? DataValue { get; set; }
        public string? Comment { get; set; }
    }
}
