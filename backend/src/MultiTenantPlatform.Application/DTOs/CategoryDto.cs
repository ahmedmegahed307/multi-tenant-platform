namespace MultiTenantPlatform.Application.DTOs
{
    public class CategoryDto : EntityBaseDto
    {
        public required string Name { get; set; }
        public required string Code { get; set; }
        public string? Description { get; set; }
        public int CompanyId { get; set; }
    }
}
