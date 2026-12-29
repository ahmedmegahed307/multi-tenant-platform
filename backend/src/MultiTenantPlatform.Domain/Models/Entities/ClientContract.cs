using MultiTenantPlatform.Domain.Models.Common;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Numerics;
using System.Text;
using System.Threading.Tasks;

namespace MultiTenantPlatform.Domain.Models.Entities
{
    public class ClientContract : EntityBase, IMustHaveCompany, IActiveEntity
    {
        public required int CompanyId { get; set; }

        public required int ClientId { get; set; }

        public required string ContractRef { get; set; }

        public string? PONumber { get; set; }

        public string? Description { get; set; }

        public required DateOnly StartDate { get; set; }

        public DateOnly? ExpiryDate { get; set; }

        public string? AdditionalInformation { get; set; }

        // Navigation properties
        public Client Client { get; set; } = null!;

        public ICollection<PMLine> PMLines { get; set; }
            = new List<PMLine>();
    }
}
