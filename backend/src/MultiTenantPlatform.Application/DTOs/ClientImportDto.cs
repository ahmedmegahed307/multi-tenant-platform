using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace MultiTenantPlatform.Application.DTOs
{
    public class ClientImportDto
    {
        public string? Code { get; set; }
        public string? Name { get; set; }

        public string? PrimaryContactName { get; set; }

        public string? PrimaryContactEmail { get; set; }

        public string? PrimaryContactPhone { get; set; }

        public string? Currency { get; set; }
        public string? VatRate { get; set; }
        public string? VatNumber { get; set; }
        public string? VatValue { get; set; }

        public string? Fax { get; set; }

        public int CompanyId { get; set; }

        public string? AddressLine1 { get; set; }
        public string? AddressLine2 { get; set; }
        public string? City { get; set; }
        public string? PostCode { get; set; }

        public double? Latitude { get; set; }
        public double? Longitude { get; set; }
        public  DateTimeOffset CreatedAt { get; set; } 
    }

    public class ClientImportResultDto
    {
        public int TotalRows { get; set; }
        public int SuccessCount { get; set; }
        public int FailedCount { get; set; }

        public List<ClientImportErrorDto> Errors { get; set; } = new();
    }

    public class ClientImportErrorDto
    {
        public int RowNumber { get; set; }
        public string? ClientName { get; set; }
        public string Error { get; set; } = string.Empty;
    }

}
