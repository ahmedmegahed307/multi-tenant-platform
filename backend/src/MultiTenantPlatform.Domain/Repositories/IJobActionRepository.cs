using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Domain.Repositories
{
    public interface IJobActionRepository
    {

        Task<IEnumerable<JobAction>> GetAllAsync(int? jobId, int? companyId);
        Task<JobAction> AddAsync(JobAction jobAction);



    }
}
