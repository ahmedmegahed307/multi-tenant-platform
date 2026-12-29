using MultiTenantPlatform.Application.DTOs;
using MultiTenantPlatform.Application.IServices;
using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.API.Controllers
{
    public class AssetModelController : BaseController<AssetModel, AssetModelDto>
    {
      
        public AssetModelController(IAssetModelService assetModelService, IResponseService responseService)
            : base(assetModelService, responseService)
        {
        }
    }
}
