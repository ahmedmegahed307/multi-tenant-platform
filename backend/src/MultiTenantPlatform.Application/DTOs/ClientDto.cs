namespace MultiTenantPlatform.Application.DTOs
{
    public class ClientDto : EntityBaseDto
    {
        public string? Code { get; set; }
        public string? Name { get; set; }
        public string? PrimaryContactName { get; set; }
        public string? PrimaryFinancialName { get; set; }
        public string? PrimaryContactEmail { get; set; }
        public string? PrimaryFinancialEmail { get; set; }
        public string? PrimaryContactPhone { get; set; }
        public string? Currency { get; set; }
        public string? VatRate { get; set; }
        public string? VatNumber { get; set; }
        public string? VatValue { get; set; }
        public string? Fax { get; set; }
        public string? LogoUrl { get; set; }
        public int CompanyId { get; set; }
        //
        public int? ParentClientId { get; set; }
        public string? AddressLine1 { get; set; }
        public string? AddressLine2 { get; set; }
        public string? City { get; set; }
        public string? PostCode { get; set; }
        public double? Latitude { get; set; }
        public double? Longitude { get; set; }
        //
        public virtual ClientDto? ParentClient { get; set; }

        public List<ClientDto> ChildClients { get; set; }
        public List<ContactDto> Contacts { get; set; }
        public List<AssetDto> Assets { get; set; }
    }
}
