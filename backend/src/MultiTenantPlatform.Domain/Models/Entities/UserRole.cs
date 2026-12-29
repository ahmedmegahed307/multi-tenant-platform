using MultiTenantPlatform.Domain.Models.Common;
using System.ComponentModel.DataAnnotations;

namespace MultiTenantPlatform.Domain.Models.Entities
{
    public class UserRole : EntityBase
    {
        [MaxLength(100)]
        public required string Role { get; set; }
    }
}
