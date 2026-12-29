using System;
using System.Collections.Generic;

namespace MultiTenantPlatform.Application.DTOs
{
    public class PMLineDto
    {
        public int Id { get; set; }

        public int CompanyId { get; set; }

        public int ClientContractId { get; set; }

        public int ExternalId { get; set; }

        public string Description { get; set; } = string.Empty;

        public int VisitsPerYear { get; set; }

        public DateOnly? RecurrenceEffectiveDate { get; set; }
        public DateOnly FirstServiceDate { get; set; }

        public int EstimatedDuration { get; set; }

        public int JobSubTypeId { get; set; }

        public int? JobTypeId { get; set; }

        public string? JobSubTypeName { get; set; }

        public decimal AmountPerVisit { get; set; }

        public string? Comments { get; set; }

        public List<int>? AssetIds { get; set; }

        public List<AssetDto>? Assets { get; set; }

        public DateOnly? EffectiveDate { get; set; }

        public bool IsActive { get; set; } = true;

        public bool IsDeleted { get; set; }

        public DateTimeOffset CreatedAt { get; set; }

        public int? CreatedByUserId { get; set; }
    }
}