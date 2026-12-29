namespace MultiTenantPlatform.Application.DTOs
{
    public class ChangePasswordDto
    {
        public required int CompanyId { get; set; }
        public required string Email { get; set; }
        public required string CurrentPassword { get; set; }
        public required string NewPassword { get; set; }
    }
}
