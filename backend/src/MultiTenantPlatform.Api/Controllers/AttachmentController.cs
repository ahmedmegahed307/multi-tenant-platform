using AutoMapper;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Net;
using MultiTenantPlatform.Application.IServices;
using MultiTenantPlatform.Application.Services;
using MultiTenantPlatform.Domain.Models;
using MultiTenantPlatform.Application.DTOs;

namespace MultiTenantPlatform.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize]
    public class AttachmentController : ControllerBase
    {

        private readonly IJobAttachmentService _jobAttachmentService;    
        private readonly IResponseService _responseService;

        public AttachmentController(IJobAttachmentService jobAttachmentService, IResponseService responseService) 
        {
            _jobAttachmentService = jobAttachmentService;
            _responseService = responseService;
        }

        [HttpPost("CreateJobAttachment")]
        [Consumes("multipart/form-data")]
        [ProducesResponseType(StatusCodes.Status403Forbidden)]
        [ProducesResponseType(StatusCodes.Status401Unauthorized)]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status201Created)]
        public async Task<IActionResult> CreateJobAttachment([FromForm] int jobId, [FromForm] int userId, [FromForm] List<IFormFile> files)
        {
            await _jobAttachmentService.AddJobAttachmentAsync(jobId, userId, files);

            return Execute(new ResponseDataDto { Code = HttpStatusCode.OK, Data = true, Message = "Successful" });
        }

        [HttpDelete("{id}")]
        [ProducesResponseType(StatusCodes.Status204NoContent)]
        [ProducesResponseType(StatusCodes.Status403Forbidden)]
        [ProducesResponseType(StatusCodes.Status401Unauthorized)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        public async Task<IActionResult> DeleteJobAttacment(int id)
        {
            var entity = await _jobAttachmentService.GetByIdAsync(id);

            if (entity == null)
            {
                return Execute(new ResponseDataDto
                {
                    Code = HttpStatusCode.NotFound
                });
            }

            _jobAttachmentService.Remove(entity);

            return Execute(new ResponseDataDto
            {
                Code = HttpStatusCode.NoContent
            });
        }


        [HttpGet("GetAll")]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [ProducesResponseType(StatusCodes.Status200OK)]
        public async Task<IActionResult> GetAll(int jobId)
        {
            var data = await _jobAttachmentService.GetAllAsync(jobId);
            return Execute(new ResponseDataDto
            {
                Code = HttpStatusCode.OK,
                Success = true,
                Data = data,
                Message = "Successful"
            });
        }


        private IActionResult Execute(ResponseDataDto response)
        {
            return _responseService.CreateResponse(response.Code, response.Data, response.Message);
        }

    }
}
