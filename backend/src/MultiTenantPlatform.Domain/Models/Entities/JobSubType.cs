using MultiTenantPlatform.Domain.Models.Common;
using System.ComponentModel.DataAnnotations;

namespace MultiTenantPlatform.Domain.Models.Entities
{
    public class JobSubType : EntityBase, IMustHaveCompany, IActiveEntity
    {
        public required string Name { get; set; }
        public int? JobTypeId { get; set; }
        [Required]
        public int CompanyId { get; set; }
        public JobType? JobType { get; set; }
    }



}
