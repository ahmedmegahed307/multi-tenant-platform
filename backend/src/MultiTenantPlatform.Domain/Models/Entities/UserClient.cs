using MultiTenantPlatform.Domain.Models.Common;

namespace MultiTenantPlatform.Domain.Models.Entities
{
    public class UserClient : EntityBase
    {
        public int? CompanyId { get; set; }
        public int? UserId { get; set; }
        public int? UserRoleId { get; set; }
        public int? LoginDate { get; set; }
        public DateTime? ModifiedDate { get; set; }
        public DateTime? DeactivationDate { get; set; }
        public int? ClientId { get; set; }
    }
}
