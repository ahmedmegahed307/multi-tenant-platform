using MultiTenantPlatform.Application.DTOs;
using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Application.IServices
{
    public interface IAssetTypeService : IService<AssetType, AssetTypeDto>
    {
        Task AddAssetTypeAsync(AssetTypeDto assetType);
        Task UpdateAsync(AssetTypeDto assetType);
    }
}
