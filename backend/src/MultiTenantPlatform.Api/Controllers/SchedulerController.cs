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

    public class SchedulerController : ControllerBase
    {
        private readonly ISchedulerEventService _eventService;
        private readonly IResponseService _responseService;


        public SchedulerController(ISchedulerEventService eventService, IResponseService responseService)
        {
            _eventService = eventService;
            _responseService = responseService;
        }


        [ProducesResponseType(StatusCodes.Status403Forbidden)]
        [ProducesResponseType(StatusCodes.Status401Unauthorized)]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [HttpGet("GetScheduler")]
        public async Task<IActionResult> GetScheduler(int companyId)
        {

            var data = await _eventService.SchedulerData(companyId);
            return Execute(new ResponseDataDto
            {
                Code = HttpStatusCode.OK,
                Data = data,
                Message = "Successful"
            });

        }



        [ProducesResponseType(StatusCodes.Status403Forbidden)]
        [ProducesResponseType(StatusCodes.Status401Unauthorized)]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status201Created)]
        [HttpPost(("CreateEvent"))]
        public async Task<IActionResult> CreateEvent(SchedulerEventDto eventDto)
        {
            await _eventService.AddAsync(eventDto);

            return Execute(new ResponseDataDto
            {
                Code = HttpStatusCode.Created,
                Message = "Successful"
            });
        }

        [HttpPut("UpdateEvent/{id}")]
        [ProducesResponseType(StatusCodes.Status204NoContent)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]

        public virtual async Task<IActionResult> UpdateEvent(int id, SchedulerEventDto eventDto)
        {
            await _eventService.Update(id, eventDto);
            return Execute(new ResponseDataDto
            {
                Code = HttpStatusCode.NoContent,
                Message = "Success"

            });

        }

        [ProducesResponseType(StatusCodes.Status204NoContent)]
        [ProducesResponseType(StatusCodes.Status403Forbidden)]
        [ProducesResponseType(StatusCodes.Status401Unauthorized)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [HttpDelete("DeleteEvent/{id}")]
        //[Authorize(Roles = "admin")]
        public async Task<IActionResult> DeleteEvent(int id)
        {
            var existingEvent = await _eventService.GetByIdAsync(id);
            _eventService.Remove(existingEvent);
            return Execute(new ResponseDataDto
            {
                Code = HttpStatusCode.NoContent,
                Message = "Success"
            });
        }

        [HttpPut("ResizeJobEvent")]
        [ProducesResponseType(StatusCodes.Status204NoContent)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        public async Task<IActionResult> ResizeJobEvent(ResizeJobDto resizeJobDto)
        {
            await _eventService.ResizeJobEvent(resizeJobDto.JobId, resizeJobDto.EstimatedDuration);
            return Execute(new ResponseDataDto
            {
                Code = HttpStatusCode.NoContent,
                Data = null,
            });
        }

        private IActionResult Execute(ResponseDataDto response)
        {
            return _responseService.CreateResponse(response.Code, response.Data, response.Message);
        }
    }

}