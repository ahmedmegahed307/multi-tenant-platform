namespace MultiTenantPlatform.Application.DTOs
{
    public class AssetManufacturerDto : EntityBaseDto
    {
        public required int TenantId { get; set; }
        public required string Code { get; set; }
        public required string Name { get; set; }
        public string? Description { get; set; }

    }
}
