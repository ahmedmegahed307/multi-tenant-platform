using Microsoft.AspNetCore.Mvc;
using System.Net;
using MultiTenantPlatform.Application.IServices;

using MultiTenantPlatform.Domain.Models.Entities;
using MultiTenantPlatform.Application.DTOs;

namespace MultiTenantPlatform.API.Controllers
{

    public class MSFieldController : BaseController<MSField, MSFieldDto>
    {
        private readonly IMSFieldService _msFieldService;
        public MSFieldController(IMSFieldService msFieldService, IResponseService responseService) : base(msFieldService, responseService)
        {
            _msFieldService = msFieldService;
        }

        [HttpPut("{id}")]
        [ProducesResponseType(StatusCodes.Status204NoContent)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        public override async Task<IActionResult> Update(int id, MSFieldDto dto)
        {
                await _msFieldService.Update(id, dto);

                return Execute(new ResponseDataDto
                {
                    Code = HttpStatusCode.NoContent,
                    Message = "success"
                });
           
        }
        [HttpPut("reorder")]
        [ProducesResponseType(StatusCodes.Status204NoContent)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        public async Task<IActionResult> Reorder(
    [FromBody] ReorderMSFieldDto dto
)
        {
            await _msFieldService.Reorder(dto);

            return Execute(new ResponseDataDto
            {
                Code = HttpStatusCode.NoContent,
                Message = "Fields reordered successfully"
            });
        }
    }

}
