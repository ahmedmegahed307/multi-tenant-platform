using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Domain.Repositories
{
    public interface IContactRepository : IGenericRepository<Contact>
    {
        Task<IEnumerable<Contact>> GetAllContactsByClientId(int clientId, int companyId);

    }
}
