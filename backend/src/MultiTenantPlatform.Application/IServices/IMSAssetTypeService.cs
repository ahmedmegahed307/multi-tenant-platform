using MultiTenantPlatform.Domain.Models.Entities;
using MultiTenantPlatform.Shared.DTOs;

namespace MultiTenantPlatform.Application.IServices
{

    public interface IMSAssetTypeService : IService<MSAssetType, MSAssetTypeDto>
    {
        Task<List<MaintenanceSheet>> GetMSsByAssetTypeId(int assetTypeId);
    }
}
