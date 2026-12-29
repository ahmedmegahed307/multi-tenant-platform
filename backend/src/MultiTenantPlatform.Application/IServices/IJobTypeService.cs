using MultiTenantPlatform.Application.DTOs;
using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Application.IServices
{
    public interface IJobTypeService : IService<JobType, JobTypeDto>
    {

        Task<JobType> GetByName(string name, int companyId);
    }
}
