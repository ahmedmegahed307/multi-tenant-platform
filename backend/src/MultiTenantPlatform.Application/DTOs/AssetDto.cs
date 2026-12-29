namespace MultiTenantPlatform.Application.DTOs
{
    public class AssetDto : EntityBaseDto
    {
        public required string SerialNo { get; set; }
        public int? AssetTypeId { get; set; }
        public string? AssetTypeName { get; set; }
        public int CompanyId { get; set; }
        public int? ClientId { get; set; }
        public int? AssetModelId { get; set; }
        public int? AssetManufacturerId { get; set; }
        public string? TagNo { get; set; }
        public int Quantity { get; set; }
        public string? Description { get; set; }
        public string? Location { get; set; }
        public string? AreaServing { get; set; }

    }
}
