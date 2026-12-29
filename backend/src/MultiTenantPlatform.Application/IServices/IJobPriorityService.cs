using MultiTenantPlatform.Application.DTOs;
using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Application.IServices
{
    public interface IJobPriorityService : IService<JobPriority, JobPriorityDto>
    {

        Task<JobPriority> GetJobPriorityByName(string name);
    }

}
