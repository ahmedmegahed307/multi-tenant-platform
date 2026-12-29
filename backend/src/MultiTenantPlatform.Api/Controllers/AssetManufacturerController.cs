using MultiTenantPlatform.Application.DTOs;
using MultiTenantPlatform.Application.IServices;
using MultiTenantPlatform.Domain.Models.Entities;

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
