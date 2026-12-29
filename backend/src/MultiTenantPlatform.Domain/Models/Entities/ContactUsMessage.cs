using MultiTenantPlatform.Domain.Models.Common;

namespace MultiTenantPlatform.Domain.Models.Entities
{
    public class ContactUsMessage : EntityBase, IActiveEntity
    {
        public string? FullName { get; set; }
        public string? Email { get; set; }
        public string? Message { get; set; }
    }
}
