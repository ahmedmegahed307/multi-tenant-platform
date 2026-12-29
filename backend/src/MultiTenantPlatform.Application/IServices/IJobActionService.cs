using MultiTenantPlatform.Application.DTOs;
using MultiTenantPlatform.Domain.Models;

namespace MultiTenantPlatform.Application.IServices
{
    public interface IJobActionService
    {

        Task<IEnumerable<JobActionDto>> GetAllAsync(int jobId);

        //Task<JobActionDto> AddAsync(JobActionDto jobAction);
        //return void
        Task AddAsync(JobActionDto jobAction);

    }
}
