using Microsoft.AspNetCore.Http;

namespace MultiTenantPlatform.Application.DTOs
{
    public class CloseJobDto
    {

        public required int JobId { get; set; }
        public required int UserId { get; set; }
        public IFormFile? EngineerSignature { get; set; }
        public IFormFile? ClientSignature { get; set; }
        public string? ClientNameOnSignature { get; set; }

        public string? EngineerNameOnSignature { get; set; } 
        public DateTime ActionDate { get; set; }

    }
}
