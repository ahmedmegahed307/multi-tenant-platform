using MultiTenantPlatform.Domain.Models.Entities;
using MultiTenantPlatform.Shared.DTOs;

namespace MultiTenantPlatform.Application.IServices
{
    public interface ISchedulerEventService : IService<SchedulerEvent, SchedulerEventDto>
    {
        Task<IEnumerable<SchedulerDto>> SchedulerData(int companyId);
        Task ResizeJobEvent(int jobId, int estimatedDuration);

    }
}
