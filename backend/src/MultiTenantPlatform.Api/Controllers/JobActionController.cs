using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Net;
using MultiTenantPlatform.Application.IServices;
using MultiTenantPlatform.Application.DTOs;

namespace MultiTenantPlatform.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize]

    public class JobActionController : ControllerBase
    {
        private readonly IJobActionService _jobActionService;
        private readonly IResponseService _responseService;

        public JobActionController(IJobActionService jobActionService, IResponseService responseService)
        {
            _jobActionService = jobActionService;
            _responseService = responseService;

        }

        [HttpGet]
        [ProducesResponseType(StatusCodes.Status403Forbidden)]
        [ProducesResponseType(StatusCodes.Status401Unauthorized)]
        [ProducesResponseType(StatusCodes.Status200OK)]
        public async Task<IActionResult> GetAll(int jobId)
        { 
             var data =  await  _jobActionService.GetAllAsync(jobId);
           return _responseService.CreateResponse(HttpStatusCode.OK, data, "success");
        }


        [HttpPost("Create")]
        [ProducesResponseType(StatusCodes.Status201Created)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [ProducesResponseType(StatusCodes.Status500InternalServerError)]
     
        public async Task<IActionResult> Create(JobActionDto dto)
        {
            await _jobActionService.AddAsync(dto);
            return _responseService.CreateResponse(HttpStatusCode.Created, null, "Successful");

        }

    }
}
