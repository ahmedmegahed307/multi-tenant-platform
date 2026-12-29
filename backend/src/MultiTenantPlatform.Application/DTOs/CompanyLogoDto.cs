using Microsoft.AspNetCore.Http;

namespace MultiTenantPlatform.Application.DTOs
{
    public class CompanyLogoDto
    {
        public int? CompanyId { get; set; }
        public IFormFile logo { get; set; }
    }
}
