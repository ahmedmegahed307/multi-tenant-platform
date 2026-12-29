using MultiTenantPlatform.Domain.Models.Entities;
using MultiTenantPlatform.Shared.DTOs;

namespace MultiTenantPlatform.Application.IServices
{
    public interface IContactService : IService<Contact, ContactDto>
    {
        Task<IEnumerable<ContactDto>> GetAllByClientId(int clientId, int companyId);
    }
}
