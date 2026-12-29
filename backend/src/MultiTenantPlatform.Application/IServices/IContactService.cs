using MultiTenantPlatform.Application.DTOs;
using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Application.IServices
{
    public interface IContactService : IService<Contact, ContactDto>
    {
        Task<IEnumerable<ContactDto>> GetAllByClientId(int clientId, int companyId);
    }
}
