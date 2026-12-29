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
    public class CompanyController : BaseController<Company, CompanyDto>
    {
        private readonly ICompanyService _companyService;
        private readonly IBlobService _blobService;


        public CompanyController(ICompanyService companyService, IBlobService blobService, IResponseService responseService)
        : base(companyService, responseService)
        {
            _companyService = companyService;
            _blobService = blobService;
        }

        [HttpGet("{id}")]
        [ProducesResponseType(StatusCodes.Status403Forbidden)]
        [ProducesResponseType(StatusCodes.Status401Unauthorized)]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        public override async Task<IActionResult> GetById(int id, int? companyId = null)
        {
            var data = await _companyService.GetByIdAsync(id,"Address");

            return Execute(new ResponseDataDto
            {
                Code = HttpStatusCode.OK,
                Data = data,
                Message = "Successful"
            });
        }

        [HttpPut("{companyId}/UploadLogo")]
        [Consumes("multipart/form-data")]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [ProducesResponseType(StatusCodes.Status201Created)]
        public async Task<IActionResult> UploadLogo(
     [FromRoute] int companyId,
     IFormFile companyLogo)
        {
            await _companyService.UpdateLogo(companyId, companyLogo);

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
            await _companyService.DeleteLogo(userId);
            return Execute(new ResponseDataDto
            {
                Code = HttpStatusCode.OK,
                Message = "Successful"
            });
        }
    }
}
