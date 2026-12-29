using MultiTenantPlatform.Domain.Models.Common;

namespace MultiTenantPlatform.Domain.Models.Entities
{
    public class Category : EntityBase, IMustHaveCompany, IActiveEntity
    {
        public required string Name { get; set; }
        public required string Code { get; set; }
        public string? Description { get; set; }
        public int CompanyId { get; set; }
    }
}
