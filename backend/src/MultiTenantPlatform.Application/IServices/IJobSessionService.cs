using MultiTenantPlatform.Domain.Models.Entities;
using MultiTenantPlatform.Shared.DTOs;

namespace MultiTenantPlatform.Application.IServices
{
    public interface IJobSessionService : IService<JobSession, JobSessionDto>
    {
        Task<IEnumerable<JobSessionDto>> GetAllAsync(int jobId);

    }
}
