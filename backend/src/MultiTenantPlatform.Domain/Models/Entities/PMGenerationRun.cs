using MultiTenantPlatform.Domain.Models.Common;
using System;
using System.Collections.Generic;

namespace MultiTenantPlatform.Domain.Models.Entities
{
    public class PMGenerationRun
        : EntityBase, IMustHaveCompany, IActiveEntity
    {
        public required int CompanyId { get; set; }

        public required int Year { get; set; }

        public required int Month { get; set; }

        public bool IsSingleVisit { get; set; }

        public DateTimeOffset StartedAt { get; set; }

        public DateTimeOffset? CompletedAt { get; set; }

        public string Status { get; set; } = "Running";

        public int TotalVisits { get; set; }

        public int CreatedCount { get; set; }

        public int AlreadyGeneratedCount { get; set; }

        public int SkippedCount { get; set; }

        public int FailedCount { get; set; }

        public ICollection<PMGenerationRunItem> Items { get; set; }
            = new List<PMGenerationRunItem>();
    }
}