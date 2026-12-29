using Microsoft.AspNetCore.Http;

namespace MultiTenantPlatform.Application.DTOs
{
    public class ServiceReportDto
    {
        public required int ClientId { get; set; }
        public required IFormFile PDF { get; set; }
    }
}
