using MultiTenantPlatform.Domain.Models.Entities;
using MultiTenantPlatform.Shared.DTOs;

namespace MultiTenantPlatform.Application.IServices
{
    public interface IAssetTypeService : IService<AssetType, AssetTypeDto>
    {
        Task AddAssetTypeAsync(AssetTypeDto assetType);
        Task UpdateAsync(AssetTypeDto assetType);
    }
}
