using MultiTenantPlatform.Domain.Models.Entities;
using MultiTenantPlatform.Shared.DTOs;

namespace MultiTenantPlatform.Application.IServices
{

    public interface IJobStatusService : IService<JobStatus, JobStatusDto>
    {

        Task<JobStatus> GetJobStatusByName(string name);
    }
}
