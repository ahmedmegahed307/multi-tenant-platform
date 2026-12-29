using MultiTenantPlatform.Domain.Models.Common;

namespace MultiTenantPlatform.Domain.Models.Entities
{
    public class Address : EntityBase
    {
        public required string AddressLine1 { get; set; }
        public required string AddressLine2 { get; set; }

        public string? City { get; set; }
        public string? PostCode { get; set; }
        public string? Country { get; set; }

        public User CreatedByUser { get; set; }
    }
}
