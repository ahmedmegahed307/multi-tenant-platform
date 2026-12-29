namespace MultiTenantPlatform.Application.DTOs
{

    public class RegisterDto
    {
        public string? CompanyName { get; set; }
        public string? Phone { get; set; }
        public required string FirstName { get; set; }
        public required string LastName { get; set; }
        public required string Email { get; set; }
        public string? Password { get; set; }
        public  int? CompanyId { get; set; }
        public bool IsActive { get; set; } = true;
        public int? UserRoleId { get; set; }
        public bool IsFirstLogin { get; set; } = true;
        public string? PrimaryIndustry { get; set; }    // initial register
        public bool ActivateNow { get; set; } = true;
    }
}
