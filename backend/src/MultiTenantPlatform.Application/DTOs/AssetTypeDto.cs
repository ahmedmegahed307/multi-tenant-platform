namespace MultiTenantPlatform.Application.DTOs
{
    public class AssetTypeDto : EntityBaseDto
    {
        public int CompanyId { get; set; }
        public int? CreatedByUserId { get; set; }
        public required string Code { get; set; }
        public required string Name { get; set; }
        public string? Description { get; set; }
        public bool IsMSIncluded { get; set; }
        public IEnumerable<int>? MaintenanceSheetsId { get; set; }


    }



}
