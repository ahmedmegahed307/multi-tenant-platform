using MultiTenantPlatform.Application.DTOs;
using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Application.IServices
{
    public interface IMSFieldService : IService<MSField, MSFieldDto>
    {
        Task<MSField> CreateMSTitleField(MaintenanceSheet maintenanceSheet);
        Task<MSField> UpdateMSTitleField(MaintenanceSheet maintenanceSheet);
        Task Update(int id, MSFieldDto dto);
        Task Reorder(ReorderMSFieldDto dto);
    }
}
