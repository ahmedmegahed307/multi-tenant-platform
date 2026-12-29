namespace MultiTenantPlatform.Application.DTOs
{
    public class ContactDto : EntityBaseDto
    {
        public string? Name { get; set; }
        public string? Email { get; set; }
        public string? Phone { get; set; }
        public string? ContactType { get; set; }
        public int? ClientId { get; set; }


    }
}
