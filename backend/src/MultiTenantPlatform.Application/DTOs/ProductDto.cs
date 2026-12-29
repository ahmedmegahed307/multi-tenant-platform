namespace MultiTenantPlatform.Application.DTOs
{
    public class ProductDto : EntityBaseDto
    {
        public required string Code { get; set; }
        public required string Name { get; set; }
        public int Quantity { get; set; }
        public int WarehouseId { get; set; }
        public string? Description { get; set; }
        public double? StandardPrice { get; set; }
        public double? JobPrice { get; set; }
        public bool SerialControlled { get; set; }
        public int CategoryId { get; set; }
        public string? Brand { get; set; }
        public int CompanyId { get; set; }
    }
}
