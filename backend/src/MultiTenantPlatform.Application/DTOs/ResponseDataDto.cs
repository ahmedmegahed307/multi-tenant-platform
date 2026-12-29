using System.Net;

namespace MultiTenantPlatform.Application.DTOs
{
    public class ResponseDataDto
    {
        public HttpStatusCode Code { get; set; }
        public bool Success { get; set; }

        public string? Status { get; set; }
        public object? Message { get; set; }

        public object? Data { get; set; }
    }
}
