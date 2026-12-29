using MultiTenantPlatform.Domain.Models.Common;
using System.ComponentModel.DataAnnotations;

namespace MultiTenantPlatform.Domain.Models.Entities
{
    public class Contact : EntityBase, IActiveEntity
    {
        public string? Name { get; set; }
        public string? Email { get; set; }
        public string? Phone { get; set; }
        public string? ContactType { get; set; }
        public int? ClientId { get; set; }
        public virtual ICollection<Job> Jobs { get; set; }
        public virtual Client? Client { get; set; }

    }
}
