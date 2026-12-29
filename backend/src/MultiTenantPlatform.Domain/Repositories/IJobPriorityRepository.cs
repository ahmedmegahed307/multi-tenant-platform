using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Domain.Repositories
{
    public interface IJobPriorityRepository : IGenericRepository<JobPriority>
    {
        Task<JobPriority> GetJobPriorityByName(string name);
    }
}
