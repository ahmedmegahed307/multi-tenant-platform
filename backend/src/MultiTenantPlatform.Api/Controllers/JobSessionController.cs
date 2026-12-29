using Microsoft.AspNetCore.Mvc;
using System.Net;
using MultiTenantPlatform.Application.IServices;

using MultiTenantPlatform.Domain.Models.Entities;
using MultiTenantPlatform.Application.DTOs;

namespace MultiTenantPlatform.API.Controllers
{


    public class JobSessionController : BaseController<JobSession, JobSessionDto>
    {
        private readonly IJobSessionService _jobSessionService;
        public JobSessionController(IJobSessionService sessionService, IResponseService responseService)
            : base(sessionService, responseService)
        {
            _jobSessionService = sessionService;
        }


        [HttpGet("GetAll")]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [ProducesResponseType(StatusCodes.Status200OK)]
        public async Task<IActionResult> GetAll(int jobId)
        {
            var data = await _jobSessionService.GetAllAsync(jobId);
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
