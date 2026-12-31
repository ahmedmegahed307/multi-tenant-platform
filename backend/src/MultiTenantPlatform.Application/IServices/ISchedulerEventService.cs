using MultiTenantPlatform.Application.DTOs;
using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Application.IServices
{
    public interface ISchedulerEventService : IService<SchedulerEvent, SchedulerEventDto>
    {
        Task<IEnumerable<SchedulerDto>> SchedulerData(int tenantId);
        Task ResizeJobEvent(int jobId, int estimatedDuration);

    }
}
