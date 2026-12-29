using Microsoft.AspNetCore.Mvc;
using System.Net;
using MultiTenantPlatform.Application.IServices;
using MultiTenantPlatform.Domain.Models.Entities;
using MultiTenantPlatform.Application.DTOs;

namespace MultiTenantPlatform.API.Controllers
{
    public class AssetTypeController : BaseController<AssetType, AssetTypeDto>
    {
        private readonly IAssetTypeService _assetTypeService;
        private readonly IMSAssetTypeService _msAssetTypeService;
        private readonly IResponseService _responseService;
        public AssetTypeController(IAssetTypeService assetTypeService,IMSAssetTypeService msAssetTypeService , IResponseService responseService)
            : base(assetTypeService, responseService)
        {
            _assetTypeService = assetTypeService;
            _msAssetTypeService = msAssetTypeService;
            _responseService = responseService;
        }
        public override async Task<IActionResult> GetAll(bool? isActive = null, int? companyId = null)
        {

            var data = await _assetTypeService.GetAllAsync(isActive, companyId, "MSAssetTypes");
            return Execute(new ResponseDataDto
            {
                Code = HttpStatusCode.OK,
                Data = data,
                Message = "Successful"
            });
        }
        public override async Task<IActionResult> Create(AssetTypeDto assetTypeCreateDto)
        {
           await _assetTypeService.AddAssetTypeAsync(assetTypeCreateDto);
            
           
            return Execute(new ResponseDataDto
            {
                Code = HttpStatusCode.Created,
                Message = "Successful"
            });

        }

        public override async Task<IActionResult> Update(int id, AssetTypeDto assetTypeUpdateDto)
        {
         
                await _assetTypeService.UpdateAsync(assetTypeUpdateDto);

                return Execute(new ResponseDataDto
                {
                    Code = HttpStatusCode.NoContent,
                    Message = "Successful"
                });
           
        }
       

    }
}
