using MultiTenantPlatform.Application.DTOs;
using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Application.IServices
{

    public interface IJobStatusService : IService<JobStatus, JobStatusDto>
    {

        Task<JobStatus> GetJobStatusByName(string name);
    }
}
