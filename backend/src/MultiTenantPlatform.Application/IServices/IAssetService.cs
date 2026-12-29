using MultiTenantPlatform.Domain.Models.Entities;
using MultiTenantPlatform.Shared.DTOs;

namespace MultiTenantPlatform.Application.IServices
{
    public interface IAssetService : IService<Asset, AssetDto>
    {
        Task<IEnumerable<AssetDto>> GetAllByClientId(int clientId, int companyId);

    }
}
