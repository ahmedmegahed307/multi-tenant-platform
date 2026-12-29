using AutoMapper;
using Microsoft.AspNetCore.Mvc;
using System.Net;
using MultiTenantPlatform.Application.IServices;
using MultiTenantPlatform.Domain.Models.Entities;
using MultiTenantPlatform.Application.DTOs;

namespace MultiTenantPlatform.API.Controllers
{
    public class AutomateJobController : BaseController<Job, JobDto>
    {
        private readonly IJobService _jobService;
        public AutomateJobController(IJobService jobService, IResponseService responseService)
            : base(jobService, responseService)
        {
            _jobService = jobService;
        }

        [HttpPost("CloseAllOpenJobs")]
        [ProducesResponseType(StatusCodes.Status200OK)]
        public async Task<IActionResult> CloseAllOpenJobs()
        {
                await _jobService.CloseAllOpenJobs();

                return Execute(new ResponseDataDto
                {
                    Code = HttpStatusCode.OK,
                    Message = "All open jobs are closed successfully."
                });
           
        }

        [HttpPost("CreateMultipleJobs")]
        [ProducesResponseType(StatusCodes.Status201Created)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        public async Task<IActionResult> CreateMultipleJobs(List<JobDto> jobCreateDtos)
        {

              await _jobService.CreateMultipleJobs(jobCreateDtos);

            return Execute(new ResponseDataDto
            {
                Code = HttpStatusCode.OK,
                Message = "Success"
            });

        }

        
    }

}

