using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Domain.Repositories
{
    public interface IUserRepository : IGenericRepository<User>
    {
        User? GetById(int id);
        Task<IEnumerable<User>> GetAllUsers(bool isActive, int tenantId);
        Task<IEnumerable<User>> GetEngineers(bool isActive, int tenantId);
        Task<User> GetEngineerByName(string name, int tenantId);
        Task<User?> GetByConfirmationTokenAsync(string token);

    }
}
