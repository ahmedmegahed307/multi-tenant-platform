using MultiTenantPlatform.Domain.Models.Common;

namespace MultiTenantPlatform.Domain.Models.Entities
{
    public class AssetModel : EntityBase, IMustHaveCompany, IActiveEntity
    {
        public required string Code { get; set; }
        public required string Name { get; set; }
        public string? Description { get; set; }
        public int CompanyId { get; set; }
        public int? AssetTypeId { get; set; }
        public AssetType? AssetType { get; set; }
    }

}
