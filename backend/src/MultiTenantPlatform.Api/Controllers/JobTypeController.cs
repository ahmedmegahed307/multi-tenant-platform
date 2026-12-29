using Microsoft.AspNetCore.Mvc;
using System.Net;
using MultiTenantPlatform.Application.IServices;

using MultiTenantPlatform.Domain.Models.Entities;
using MultiTenantPlatform.Application.DTOs;

namespace MultiTenantPlatform.API.Controllers
{
    public class JobTypeController : BaseController<JobType, JobTypeDto>
    {
        private readonly IJobTypeService _jobTypeService;
        private readonly IResponseService _responseService;

        public JobTypeController(IJobTypeService jobTypeService, IResponseService responseService) : base(jobTypeService, responseService)
        {
            _jobTypeService = jobTypeService;
            _responseService = responseService;
        }


        [HttpGet("GetAllWithSubTypes")]
        [ProducesResponseType(StatusCodes.Status403Forbidden)]
        [ProducesResponseType(StatusCodes.Status401Unauthorized)]
        [ProducesResponseType(StatusCodes.Status200OK)]
        public async Task<IActionResult> GetAllWithSubTypes(bool? isActive = null, int? companyId = null)
        {
            var data = await _jobTypeService.GetAllAsync(isActive, companyId, "JobSubTypes");
            return Execute(new ResponseDataDto
            {
                Code = HttpStatusCode.OK,
                Data = data,
                Message = "Successful"
            });

        }

    }
}

