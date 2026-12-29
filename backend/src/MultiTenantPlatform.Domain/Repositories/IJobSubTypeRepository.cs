using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Domain.Repositories
{
    public interface IJobSubTypeRepository : IGenericRepository<JobSubType>
    {
        Task<JobSubType> GetByName(string name, int companyId);

    }
}
