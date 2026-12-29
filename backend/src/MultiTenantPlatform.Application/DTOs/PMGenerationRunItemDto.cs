using System;

namespace MultiTenantPlatform.Application.DTOs
{
    public class PMGenerationRunItemDto
    {
        public int Id { get; set; }

        public int CompanyId { get; set; }

        public int PMGenerationRunId { get; set; }

        public int PMVisitId { get; set; }

        public int PMLineId { get; set; }

        public int PMLineExternalId { get; set; }

        public int ClientContractId { get; set; }

        public int VisitExternalId { get; set; }

        public string ContractRef { get; set; } = string.Empty;

        public string Description { get; set; } = string.Empty;

        public string? ClientName { get; set; }

        public DateOnly PlannedDate { get; set; }

        public int EstimatedDuration { get; set; }

        public string Outcome { get; set; } = string.Empty;

        public int? JobId { get; set; }

        public int? JobExternalId { get; set; }

        public string? Message { get; set; }

        public bool CanGenerate => Outcome == "Ready";
    }
}