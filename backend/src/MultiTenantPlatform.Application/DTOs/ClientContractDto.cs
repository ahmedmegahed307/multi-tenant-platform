using System;

namespace MultiTenantPlatform.Application.DTOs
{
    public class ClientContractDto
    {
        public int Id { get; set; }

        public int CompanyId { get; set; }

        public int ClientId { get; set; }

        public string? ClientName { get; set; }

        public string ContractRef { get; set; } = string.Empty;

        public string? PONumber { get; set; }

        public string? Description { get; set; }

        public DateOnly StartDate { get; set; }

        public DateOnly? ExpiryDate { get; set; }

        public string? AdditionalInformation { get; set; }

        public bool IsActive { get; set; } = true;

        public bool IsDeleted { get; set; }

        public DateTimeOffset CreatedAt { get; set; }

        public int? CreatedByUserId { get; set; }
    }
}