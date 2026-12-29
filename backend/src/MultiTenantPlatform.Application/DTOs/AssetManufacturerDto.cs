namespace MultiTenantPlatform.Application.DTOs
{
    public class AssetManufacturerDto : EntityBaseDto
    {
        public required int CompanyId { get; set; }
        public required string Code { get; set; }
        public required string Name { get; set; }
        public string? Description { get; set; }

    }
}
