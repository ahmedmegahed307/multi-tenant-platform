using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Domain.Repositories
{
    public interface IJobMSRepsitory : IGenericRepository<JobMS>
    {
        Task<IEnumerable<JobMS>> GetAllAsync(int jobId);
        Task<bool> AreAllJobMSsValid(int jobId);

    }
}
