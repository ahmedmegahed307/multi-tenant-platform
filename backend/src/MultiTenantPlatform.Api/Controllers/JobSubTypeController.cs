using Microsoft.AspNetCore.Mvc;
using System.Net;
using MultiTenantPlatform.Application.IServices;

using MultiTenantPlatform.Domain.Models.Entities;
using MultiTenantPlatform.Application.DTOs;

namespace MultiTenantPlatform.API.Controllers
{
    public class JobSubTypeController : BaseController<JobSubType, JobSubTypeDto>
    {
        private readonly IJobSubTypeService _jobSubTypeService;

        public JobSubTypeController(IJobSubTypeService jobSubTypeService, IResponseService responseService) : base(jobSubTypeService, responseService)
        {
            _jobSubTypeService = jobSubTypeService;
        }




        [HttpGet("GetAll")]
        [ProducesResponseType(StatusCodes.Status403Forbidden)]
        [ProducesResponseType(StatusCodes.Status401Unauthorized)]
        [ProducesResponseType(StatusCodes.Status200OK)]
        public override async Task<IActionResult> GetAll(bool? isActive = null, int? companyId = null)
        {
            var data = await _jobSubTypeService.GetAllAsync(isActive, companyId, "JobType");
            return Execute(new ResponseDataDto
            {
                Code = HttpStatusCode.OK,
                Data = data,
                Message = "success"
            });
        }

        [HttpGet("GetAllByJobTypeId")]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        [ProducesResponseType(StatusCodes.Status401Unauthorized)]
        [ProducesResponseType(StatusCodes.Status200OK)]
        public async Task<IActionResult> GetAllByJobTypeId(int typeId)
        {
            var data = await _jobSubTypeService.GetAllByJobTypeId(typeId);
            return Execute(new ResponseDataDto
            {
                Code = HttpStatusCode.OK,
                Data = data,
                Message = "success"
            });
        }



    }
}

