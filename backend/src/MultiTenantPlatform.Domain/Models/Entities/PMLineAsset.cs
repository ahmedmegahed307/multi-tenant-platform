using MultiTenantPlatform.Domain.Models.Common;

namespace MultiTenantPlatform.Domain.Models.Entities
{
    public class PMLineAsset : EntityBase, IMustHaveCompany, IActiveEntity
    {
        public required int CompanyId { get; set; }

        public required int PMLineId { get; set; }

        public required int AssetId { get; set; }

        public PMLine PMLine { get; set; } = null!;

        public Asset Asset { get; set; } = null!;
    }
}