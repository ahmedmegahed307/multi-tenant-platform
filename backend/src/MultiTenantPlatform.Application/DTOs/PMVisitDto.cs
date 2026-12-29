using System;

namespace MultiTenantPlatform.Application.DTOs
{
    public class PMVisitDto
    {
        public int Id { get; set; }

        public int CompanyId { get; set; }

        public int PMLineId { get; set; }

        public int ExternalId { get; set; }

        public DateOnly OccurrenceDate { get; set; }

        public DateOnly PlannedDate { get; set; }

        public int EstimatedDuration { get; set; }

        public bool IsGenerated { get; set; }

        public DateTimeOffset? GeneratedAt { get; set; }

        public int? GeneratedByUserId { get; set; }

        public int? JobId { get; set; }

        public int? JobExternalId { get; set; }

        public string? PONumber { get; set; }

        public decimal? AmountPerVisit { get; set; }

        public bool IsActive { get; set; } = true;

        public bool IsDeleted { get; set; }

        public DateTimeOffset CreatedAt { get; set; }

        public int? CreatedByUserId { get; set; }
    }
}