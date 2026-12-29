using MultiTenantPlatform.Domain.Models.Common;

namespace MultiTenantPlatform.Domain.Models.Entities
{
    public class PMLine : EntityBase, IMustHaveCompany, IActiveEntity
    {
        public required int CompanyId { get; set; }

        public required int ClientContractId { get; set; }

        public int ExternalId { get; set; }

        public required string Description { get; set; }

        public required int VisitsPerYear { get; set; }

        public required DateOnly FirstServiceDate { get; set; }
        public DateOnly? RecurrenceEffectiveDate { get; set; }
        public required int EstimatedDuration { get; set; }

        public required int JobSubTypeId { get; set; }

        public decimal AmountPerVisit { get; set; }

        public string? Comments { get; set; }

        // Navigation properties
        public ClientContract ClientContract { get; set; } = null!;

        public JobSubType JobSubType { get; set; } = null!;

        public ICollection<PMLineAsset> PMLineAssets { get; set; }
            = new List<PMLineAsset>();

        public ICollection<PMVisit> PMVisits { get; set; }
            = new List<PMVisit>();
    }
}