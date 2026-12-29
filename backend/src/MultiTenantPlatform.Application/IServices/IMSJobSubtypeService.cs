using MultiTenantPlatform.Domain.Models.Entities;
using MultiTenantPlatform.Shared.DTOs;

namespace MultiTenantPlatform.Application.IServices
{
    public interface IMSJobSubtypeService : IService<MSJobSubType, MSJobSubTypeDto>
    {
        Task AddAsync(MaintenanceSheetDto msCreateDto, int maintenanceSheetId);
        Task UpdateAsync(MaintenanceSheet existingMS, IEnumerable<int> newJobSubTypeIds);
        Task<List<MaintenanceSheet>> GetMSsByJobSubtypeId(int jobSubtypeId);
    }
}

