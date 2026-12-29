using MultiTenantPlatform.Application.IServices;
using MultiTenantPlatform.Domain.Models.Entities;
using MultiTenantPlatform.Shared.DTOs;

namespace MultiTenantPlatform.API.Controllers
{
    public class AssetManufacturerController : BaseController<AssetManufacturer, AssetManufacturerDto>
    {
        public AssetManufacturerController(IAssetManufacturerService assetManufacturerService, IResponseService responseService)
            : base(assetManufacturerService, responseService)
        {
           
        }
    }
}
