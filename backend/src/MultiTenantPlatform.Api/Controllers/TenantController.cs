using DocumentFormat.OpenXml.Vml.Office;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using MultiTenantPlatform.Application.DTOs;
using MultiTenantPlatform.Application.IServices;
using MultiTenantPlatform.Application.Services;
using MultiTenantPlatform.Domain.Constants;
using MultiTenantPlatform.Domain.Models.Entities;

using System.Net;

namespace MultiTenantPlatform.API.Controllers
{
    [Authorize(Roles = Roles.Admin)]
    public class TenantController : BaseController<Tenant, TenantDto>
    {
        private readonly ITenantService _tenantService;
        private readonly IBlobService _blobService;


        public TenantController(ITenantService tenantService, IBlobService blobService, IResponseService responseService)
        : base(tenantService, responseService)
        {
            _tenantService = tenantService;
            _blobService = blobService;
        }

        [HttpGet("{id}")]
        [ProducesResponseType(StatusCodes.Status403Forbidden)]
        [ProducesResponseType(StatusCodes.Status401Unauthorized)]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        public override async Task<IActionResult> GetById(int id, int? tenantId = null)
        {
            var data = await _tenantService.GetByIdAsync(id,"Address");

            return Execute(new ResponseDataDto
            {
                Code = HttpStatusCode.OK,
                Data = data,
                Message = "Successful"
            });
        }

        [HttpPut("{tenantId}/UploadLogo")]
        [Consumes("multipart/form-data")]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [ProducesResponseType(StatusCodes.Status201Created)]
        public async Task<IActionResult> UploadLogo(
     [FromRoute] int tenantId,
     IFormFile tenantLogo)
        {
            await _tenantService.UpdateLogo(tenantId, tenantLogo);

            return Execute(new ResponseDataDto
            {
                Code = HttpStatusCode.Created,
                Message = "success"
            });
        }
        //delete photo
        [HttpDelete("DeleteLogo/{userId}")]
        [ProducesResponseType(StatusCodes.Status204NoContent)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [ProducesResponseType(StatusCodes.Status200OK)]
        public async Task<IActionResult> DeleteLogo(int userId)
        {
            await _tenantService.DeleteLogo(userId);
            return Execute(new ResponseDataDto
            {
                Code = HttpStatusCode.OK,
                Message = "Successful"
            });
        }
    }
}
