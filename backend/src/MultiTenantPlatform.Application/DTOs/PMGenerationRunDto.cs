using System;
using System.Collections.Generic;

namespace MultiTenantPlatform.Application.DTOs
{
    public class PMGenerationRunDto
    {
        public int Id { get; set; }

        public int CompanyId { get; set; }

        public int Year { get; set; }

        public int Month { get; set; }

        public bool IsSingleVisit { get; set; }

        public DateTimeOffset StartedAt { get; set; }

        public DateTimeOffset? CompletedAt { get; set; }

        public int? CreatedByUserId { get; set; }

        public string Status { get; set; } = string.Empty;

        public int TotalVisits { get; set; }

        public int CreatedCount { get; set; }

        public int AlreadyGeneratedCount { get; set; }

        public int SkippedCount { get; set; }

        public int FailedCount { get; set; }

        public int PendingCount { get; set; }

        public List<PMGenerationRunItemDto> Items { get; set; }
            = new();
    }
}