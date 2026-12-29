using MultiTenantPlatform.Domain.Models.Common;

namespace MultiTenantPlatform.Domain.Models.Entities
{
    public class Client : EntityBase, IActiveEntity, IMustHaveCompany
    {
        public required string Name { get; set; }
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
        public string? Code { get; set; }
        public int CompanyId { get; set; }
        public int? ParentClientId { get; set; } // if null, then standalone client, otherwise, it's a site of the parent client
        public virtual Client? ParentClient { get; set; }
        public string? AddressLine1 { get; set; }
        public string? AddressLine2 { get; set; }
        public string? City { get; set; }
        public string? PostCode { get; set; }
        public double? Latitude { get; set; }
        public double? Longitude { get; set; }
        //
        public virtual ICollection<Client>? ChildClients { get; set;}
        public virtual ICollection<Contact>? Contacts { get; set; }
        public virtual ICollection<Asset>? Assets { get; set; }
    }
}
