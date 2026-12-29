namespace MultiTenantPlatform.Application.DTOs
{
    public class AssetModelDto : EntityBaseDto
    {
        public required int CompanyId { get; set; }
        public required int AssetTypeId { get; set; }
        public required string Code { get; set; }
        public required string Name { get; set; }
        public string? Description { get; set; }
    }
}
