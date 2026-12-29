using MultiTenantPlatform.Domain.Models.Common;

namespace MultiTenantPlatform.Domain.Models.Entities
{
    public class JobActionStatus : EntityBase
    {
        public required string StatusCode { get; set; }
        public required string Status { get; set; }
    }

}
