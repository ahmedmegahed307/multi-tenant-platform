using MultiTenantPlatform.Domain.Models.Common;

namespace MultiTenantPlatform.Domain.Models.Entities
{
    public class PMVisit : EntityBase, IMustHaveCompany, IActiveEntity
    {
        public required int CompanyId { get; set; }

        public required int PMLineId { get; set; }

        public int ExternalId { get; set; }

        public required DateOnly OccurrenceDate { get; set; }

        public required DateOnly PlannedDate { get; set; }

        public required int EstimatedDuration { get; set; }

        public DateTimeOffset? GeneratedAt { get; set; }

        public int? GeneratedByUserId { get; set; }

        // Commercial values at the time of generation
        public string? PONumber { get; set; }

        public decimal? AmountPerVisit { get; set; }

        // Navigation properties
        public PMLine PMLine { get; set; } = null!;

        public User? GeneratedByUser { get; set; }

        public Job? Job { get; set; }
    }
}