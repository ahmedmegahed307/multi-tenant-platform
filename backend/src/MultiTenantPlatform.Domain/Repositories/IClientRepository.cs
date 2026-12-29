using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Domain.Repositories
{
    public interface IClientRepository : IGenericRepository<Client>
    {
        Task<Client> GetByName(string name, int companyId);
        Task<Client> GetByIdAsync(int id);
    }
}
