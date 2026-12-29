using AutoMapper;
using Microsoft.AspNetCore.Mvc;
using System.Net;
using MultiTenantPlatform.Application.IServices;

using MultiTenantPlatform.Domain.Models.Entities;
using MultiTenantPlatform.Application.DTOs;

namespace MultiTenantPlatform.API.Controllers
{

    public class JobIssueController : BaseController<JobIssue, JobIssueDto>
    {
        private readonly IJobIssueService _jobIssueService;
        public JobIssueController(IJobIssueService issueService, IMapper mapper, IResponseService responseService)
            : base(issueService, responseService)
        {
            _jobIssueService = issueService;
        }

        public override async Task<IActionResult> Create(JobIssueDto dto)
        {
            await _jobIssueService.CreateAsync(dto);
            return Execute(new ResponseDataDto
            {
                Code = HttpStatusCode.Created,
                Success = true,
                Message = "Successful"
            });
        }

        [HttpGet("GetAll")]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [ProducesResponseType(StatusCodes.Status200OK)]
        public async Task<IActionResult> GetAll(int jobId)
        {
            var data = await _jobIssueService.GetAllAsync(jobId);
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
