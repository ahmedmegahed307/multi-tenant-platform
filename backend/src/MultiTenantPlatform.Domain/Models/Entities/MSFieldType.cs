using MultiTenantPlatform.Domain.Models.Common;

namespace MultiTenantPlatform.Domain.Models.Entities
{
    public class MSFieldType : EntityBase
    {
        public required string Name { get; set; }
        public required char Code { get; set; }
    }
}
