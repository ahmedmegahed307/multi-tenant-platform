using Microsoft.AspNetCore.Http;

namespace MultiTenantPlatform.Application.DTOs
{
    public class TenantLogoDto
    {
        public int? TenantId { get; set; }
        public IFormFile logo { get; set; }
    }
}
