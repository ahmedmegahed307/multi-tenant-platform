using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Domain.Repositories
{
    public interface IJobTypeRepository : IGenericRepository<JobType>
    {
        Task<JobType> GetByName(string name, int companyId);
    }
}
