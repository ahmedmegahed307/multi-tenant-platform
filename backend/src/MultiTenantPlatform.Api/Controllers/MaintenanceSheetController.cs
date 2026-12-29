using Microsoft.AspNetCore.Mvc;
using System.Net;
using MultiTenantPlatform.Application.IServices;

using MultiTenantPlatform.Domain.Models.Entities;
using MultiTenantPlatform.Application.DTOs;

namespace MultiTenantPlatform.API.Controllers
{
    public class MaintenanceSheetController : BaseController<MaintenanceSheet, MaintenanceSheetDto>
    {
        private readonly IMSService _msService;
        private readonly IResponseService _responseService;


        public MaintenanceSheetController(
            IMSService msService,
            IResponseService responseService
            ) : base(msService, responseService)
        {
            _msService = msService;
            _responseService = responseService;
        }


        public override async Task<IActionResult> Create(MaintenanceSheetDto msCreateDto)
        {
            var createdMS = await _msService.AddMaintenanceSheetAsync(msCreateDto);

            var responseDataDto = new ResponseDataDto
            {
                Code = HttpStatusCode.Created,
                Data = createdMS,
                Message = "Successful"
            };

            return CreatedAtAction(nameof(GetById), new { id = createdMS.Id }, responseDataDto);
        }

        public override async Task<IActionResult> Update(int id, MaintenanceSheetDto msUpdateDto)
        {
            await _msService.UpdateMaintenanceSheetAsync(id, msUpdateDto);
            return Execute(new ResponseDataDto
            {
                Code = HttpStatusCode.NoContent,
                Message = "Successful"
            });
        }

        [HttpGet("{id}")]
        [ProducesResponseType(StatusCodes.Status403Forbidden)]
        [ProducesResponseType(StatusCodes.Status401Unauthorized)]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        public override async Task<IActionResult> GetById(int id, int? companyId = null)
        {
            var data = await _msService.GetByIdAsync(id, "MSFields.MSFieldType,MSJobSubTypes", companyId);

            return Execute(new ResponseDataDto
            {
                Code = HttpStatusCode.OK,
                Data = data,
                Message = "Successful"
            });
        }

    }
}

