using MultiTenantPlatform.Application.DTOs;
using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Application.IServices
{
    public interface IJobSessionService : IService<JobSession, JobSessionDto>
    {
        Task<IEnumerable<JobSessionDto>> GetAllAsync(int jobId);

    }
}
