using MultiTenantPlatform.Application.DTOs;
using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Application.IServices
{
    public interface IAssetService : IService<Asset, AssetDto>
    {
        Task<IEnumerable<AssetDto>> GetAllByClientId(int clientId, int companyId);

    }
}
