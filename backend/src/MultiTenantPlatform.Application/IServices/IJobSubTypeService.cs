using MultiTenantPlatform.Domain.Models.Entities;
using MultiTenantPlatform.Shared.DTOs;

namespace MultiTenantPlatform.Application.IServices
{
    public interface IJobSubTypeService : IService<JobSubType, JobSubTypeDto>
    {

        Task<IEnumerable<JobSubTypeDto>> GetAllByJobTypeId(int typeId);
        Task<JobSubType> GetByName(string name, int companyId);

    }

}
