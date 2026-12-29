using MultiTenantPlatform.Domain.Models.Common;
using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace MultiTenantPlatform.Domain.Models.Entities
{
    public class SchedulerEvent : EntityBase, IMustHaveCompany, IActiveEntity
    {
        public int CompanyId { get; set; }
        public string EventType { get; set; }
        public string? Title { get; set; }
        public string? Description { get; set; }
        public DateTime StartDate { get; set; }
        public DateTime EndDate { get; set; }
        public DateTime? ModifiedDate { get; set; }
        public virtual int? ModifiedByUserId { get; set; }
        public virtual Company Company { get; set; }
        public string? EmployeesId { get; set; }

    }
}
