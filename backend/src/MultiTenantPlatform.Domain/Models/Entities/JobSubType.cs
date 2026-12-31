using MultiTenantPlatform.Domain.Models.Common;
using System.ComponentModel.DataAnnotations;

namespace MultiTenantPlatform.Domain.Models.Entities
{
    public class JobSubType : EntityBase, IMustHaveTenant, IActiveEntity
    {
        public required string Name { get; set; }
        public int? JobTypeId { get; set; }
        [Required]
        public int TenantId { get; set; }
        public JobType? JobType { get; set; }
    }



}
