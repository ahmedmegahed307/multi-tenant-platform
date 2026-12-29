using MultiTenantPlatform.Domain.Models.Common;

namespace MultiTenantPlatform.Domain.Models.Entities
{
    public class AssetType : EntityBase, IMustHaveCompany, IActiveEntity
    {
        public required string Code { get; set; }
        public required string Name { get; set; }
        public string? Description { get; set; }
        public int CompanyId { get; set; }
        public bool IsMSIncluded { get; set; }
        public virtual ICollection<MSAssetType> MSAssetTypes { get; set; }

    }
}
