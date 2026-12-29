namespace MultiTenantPlatform.Application.DTOs
{
    public class MSAssetTypeDto : EntityBaseDto
    {
        public int? AssetTypeId { get; set; }

        public int? MaintenanceSheetId { get; set; }
        public virtual AssetTypeDto? AssetType { get; set; }
        public virtual MaintenanceSheetDto? MaintenanceSheet { get; set; }
    }
}
