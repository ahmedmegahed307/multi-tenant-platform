using MultiTenantPlatform.Application.DTOs;
using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Application.IServices
{
    public interface IMSService : IService<MaintenanceSheet, MaintenanceSheetDto>
    {
        Task<MaintenanceSheetDto> AddMaintenanceSheetAsync(MaintenanceSheetDto msCreateDto);
        Task UpdateMaintenanceSheetAsync(int id, MaintenanceSheetDto msUpdateDto);

    }
}
