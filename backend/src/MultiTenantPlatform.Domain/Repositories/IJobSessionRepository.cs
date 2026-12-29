using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Domain.Repositories
{
    public interface IJobSessionRepository : IGenericRepository<JobSession>
    {
        Task<IEnumerable<JobSession>> GetAllAsync(int jobId);

    }
}
