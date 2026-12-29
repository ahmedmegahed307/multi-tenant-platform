using MultiTenantPlatform.Domain.Models.Entities;
using MultiTenantPlatform.Shared.DTOs;

namespace MultiTenantPlatform.Application.IServices
{
    public interface IJobTypeService : IService<JobType, JobTypeDto>
    {

        Task<JobType> GetByName(string name, int companyId);
    }
}
