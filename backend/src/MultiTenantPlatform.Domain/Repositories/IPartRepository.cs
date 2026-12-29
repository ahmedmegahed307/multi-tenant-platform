using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Domain.Repositories
{
    public interface IPartRepository : IGenericRepository<JobPart>
    {
        Task<IEnumerable<JobPart>> GetAllAsync(int jobId);
    }
}
