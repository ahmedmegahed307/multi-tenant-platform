using MultiTenantPlatform.Domain.Models.Common;
using System;

namespace MultiTenantPlatform.Domain.Models.Entities
{
    public class PMGenerationRunItem
        : EntityBase, IMustHaveCompany, IActiveEntity
    {
        public required int CompanyId { get; set; }

        public required int PMGenerationRunId { get; set; }

        public required int PMVisitId { get; set; }

        public int PMLineId { get; set; }

        public int PMLineExternalId { get; set; }

        public int ClientContractId { get; set; }

        public int VisitExternalId { get; set; }

        public string ContractRef { get; set; } = string.Empty;

        public string Description { get; set; } = string.Empty;

        public string? ClientName { get; set; }

        public DateOnly PlannedDate { get; set; }

        public int EstimatedDuration { get; set; }

        public string Outcome { get; set; } = "Pending";

        public int? JobId { get; set; }

        public int? JobExternalId { get; set; }

        public string? Message { get; set; }

        public PMGenerationRun PMGenerationRun { get; set; } = null!;

        public PMVisit PMVisit { get; set; } = null!;
    }
}