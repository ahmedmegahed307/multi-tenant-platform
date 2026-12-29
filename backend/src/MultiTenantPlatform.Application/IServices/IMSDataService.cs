using MultiTenantPlatform.Application.DTOs;
using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Application.IServices
{
    public interface IMSDataService : IService<MSData, MSDataDto>
    {
        Task<bool> BatchCreateMSData(IEnumerable<MSDataDto> msDataList);

        Task<bool> BatchUpdateMSData(IEnumerable<MSDataDto> msDataList);

    }
}
