using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Domain.Repositories
{
    public interface IJobStatusRepository : IGenericRepository<JobStatus>
    {
        Task<JobStatus> GetJobStatusByName(string name);

    }
}
