using MultiTenantPlatform.Application.DTOs;
using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Application.IServices
{

    public interface IMSAssetTypeService : IService<MSAssetType, MSAssetTypeDto>
    {
        Task<List<MaintenanceSheet>> GetMSsByAssetTypeId(int assetTypeId);
    }
}
