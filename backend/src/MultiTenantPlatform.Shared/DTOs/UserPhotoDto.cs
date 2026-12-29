using Microsoft.AspNetCore.Http;

namespace MultiTenantPlatform.Shared.DTOs
{
    public class UserPhotoDto
    {
        public IFormFile UserPhoto { get; set; }
    }
}
