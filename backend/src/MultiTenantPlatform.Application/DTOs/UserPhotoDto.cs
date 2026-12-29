using Microsoft.AspNetCore.Http;

namespace MultiTenantPlatform.Application.DTOs
{
    public class UserPhotoDto
    {
        public IFormFile UserPhoto { get; set; }
    }
}
