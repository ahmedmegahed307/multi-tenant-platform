using Microsoft.AspNetCore.Http;

namespace MultiTenantPlatform.Shared.DTOs
{
    public class CompanyLogoDto
    {
        public int? CompanyId { get; set; }
        public IFormFile logo { get; set; }
    }
}
