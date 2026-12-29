using Microsoft.AspNetCore.Http;

namespace MultiTenantPlatform.Application.DTOs
{
    public class JobAttachmentDto : EntityBaseDto
    {
        public int JobId { get; set; }
        public int CreatedByUserId { get; set; }
        public IFormFile? FileToUpload { get; set; }
        public string? FileName { get; set; }
        public string? FileURL { get; set; }
        public string? FileType { get; set; }
        public DateTimeOffset CreatedAt { get; set; }
        public UserDto? CreatedByUser { get; set; }

    }
}
