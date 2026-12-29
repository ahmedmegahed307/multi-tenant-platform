using Microsoft.AspNetCore.Mvc;
using System.Net;
using MultiTenantPlatform.Application.IServices;
using MultiTenantPlatform.Application.Services;

using MultiTenantPlatform.Domain.Models.Entities;
using MultiTenantPlatform.Application.DTOs;

namespace MultiTenantPlatform.API.Controllers
{

    public class PartController : BaseController<JobPart, JobPartDto>
    {
        private readonly IPartService _partService;
        public PartController(IPartService partService, IResponseService responseService)
            : base(partService, responseService)
        {
            _partService = partService;
        }

        [HttpGet("GetAll")]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [ProducesResponseType(StatusCodes.Status200OK)]
        public async Task<IActionResult> GetAll(int jobId)
        {
            var data = await _partService.GetAllAsync(jobId);
            return Execute(new ResponseDataDto
            {
                Code = HttpStatusCode.OK,
                Success = true,
                Data = data,
                Message = "Successful"
            });
        }
    }
}
