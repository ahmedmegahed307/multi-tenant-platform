using Microsoft.AspNetCore.Mvc;
using System.Net;
using MultiTenantPlatform.Application.IServices;
using MultiTenantPlatform.Domain.Models.Entities;
using MultiTenantPlatform.Application.DTOs;

namespace MultiTenantPlatform.API.Controllers
{
    public class AssetController : BaseController<Asset, AssetDto>
    {
        private readonly IAssetService _assetService;
        private readonly IResponseService _responseService;
        public AssetController(IAssetService assetService,
                               IResponseService responseService) : base(assetService, responseService)
        {
            _assetService = assetService;
            _responseService = responseService;
        }


        [HttpGet("GetAllByClientId")]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        [ProducesResponseType(StatusCodes.Status401Unauthorized)]
        [ProducesResponseType(StatusCodes.Status200OK)]
        public async Task<IActionResult> GetAllByClientId(int clientId, int companyId)
        {
            var data = await _assetService.GetAllByClientId(clientId, companyId);

            return Execute(new ResponseDataDto
            {
                Code = HttpStatusCode.OK,
                Data = data,
                Message = "success"
            });


        }


        

    }
}
