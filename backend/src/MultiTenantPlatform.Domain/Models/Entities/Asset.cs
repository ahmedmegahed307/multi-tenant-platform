using MultiTenantPlatform.Domain.Models.Common;

namespace MultiTenantPlatform.Domain.Models.Entities
{
    public class Asset : EntityBase, IMustHaveCompany, IActiveEntity
    {
        public required string SerialNo { get; set; }
        public int CompanyId { get; set; }
        public int? ClientId { get; set; }
        public int? AssetModelId { get; set; }
        public int? AssetManufacturerId { get; set; }
        public int? AssetTypeId { get; set; }
        public string? TagNo { get; set; }
        public int? Quantity { get; set; }
        public string? Description { get; set; }
        public string? Location { get; set; }
        public string? AreaServing { get; set; }
        public AssetModel? AssetModel { get; set; }
        public AssetManufacturer? AssetManufacturer { get; set; }
        public AssetType? AssetType { get; set; }
        public required Client Client { get; set; }
        public virtual ICollection<JobIssueAsset> JobIssueAssets{ get; set; } = new HashSet<JobIssueAsset>();
    }

}
