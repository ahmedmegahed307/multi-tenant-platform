using MultiTenantPlatform.Domain.Models.Entities;
using MultiTenantPlatform.Shared.DTOs;

namespace MultiTenantPlatform.Application.IServices
{
    public interface IJobPriorityService : IService<JobPriority, JobPriorityDto>
    {

        Task<JobPriority> GetJobPriorityByName(string name);
    }

}
