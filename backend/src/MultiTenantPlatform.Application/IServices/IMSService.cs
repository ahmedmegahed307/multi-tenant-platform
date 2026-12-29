using MultiTenantPlatform.Domain.Models.Entities;
using MultiTenantPlatform.Shared.DTOs;

namespace MultiTenantPlatform.Application.IServices
{
    public interface IMSService : IService<MaintenanceSheet, MaintenanceSheetDto>
    {
        Task<MaintenanceSheetDto> AddMaintenanceSheetAsync(MaintenanceSheetDto msCreateDto);
        Task UpdateMaintenanceSheetAsync(int id, MaintenanceSheetDto msUpdateDto);

    }
}
