using MultiTenantPlatform.Domain.Models.Common;

namespace MultiTenantPlatform.Domain.Models.Entities
{
    public class AssetType : EntityBase, IMustHaveTenant, IActiveEntity
    {
        public required string Code { get; set; }
        public required string Name { get; set; }
        public string? Description { get; set; }
        public int TenantId { get; set; }
        public bool IsMSIncluded { get; set; }
        public virtual ICollection<MSAssetType> MSAssetTypes { get; set; }

    }
}
