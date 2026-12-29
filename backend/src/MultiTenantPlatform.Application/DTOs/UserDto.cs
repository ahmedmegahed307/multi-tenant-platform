namespace MultiTenantPlatform.Application.DTOs
{
    public class UserDto : EntityBaseDto
    {
        public string? Initials { get; set; }
        public int? ClientId { get; set; }
        public required string FirstName { get; set; }
        public required string LastName { get; set; }
        public string? FullName { get; set; }
        public string? ContactName { get; set; }
        public bool IsDeleted { get; set; }
        public string? Phone { get; set; }
        public int UserRoleId { get; set; }
        public int? CompanyId { get; set; }
        public string? ProfilePhotoUrl { get; set; }
        public string? Email { get; set; }
        public CompanyDto? Company { get; set; }
    }

  
}
