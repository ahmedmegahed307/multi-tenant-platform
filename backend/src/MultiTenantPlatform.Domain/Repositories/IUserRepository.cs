using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Domain.Repositories
{
    public interface IUserRepository : IGenericRepository<User>
    {
        User? GetById(int id);
        Task<IEnumerable<User>> GetAllUsers(bool isActive, int companyId);
        Task<IEnumerable<User>> GetEngineers(bool isActive, int companyId);
        Task<User> GetEngineerByName(string name, int companyId);
        Task<User?> GetByConfirmationTokenAsync(string token);

    }
}
