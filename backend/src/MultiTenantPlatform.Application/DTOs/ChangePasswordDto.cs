namespace MultiTenantPlatform.Application.DTOs
{
    public class ChangePasswordDto
    {
        public required int TenantId { get; set; }
        public required string Email { get; set; }
        public required string CurrentPassword { get; set; }
        public required string NewPassword { get; set; }
    }
}
