using Microsoft.AspNetCore.Mvc;
using System.Net;
using MultiTenantPlatform.Application.IServices;

using MultiTenantPlatform.Domain.Models.Entities;
using MultiTenantPlatform.Application.DTOs;

namespace MultiTenantPlatform.API.Controllers
{

    public class NotificationController : BaseController<Notification, NotificationDto>
    {
        private readonly INotificationService _notificationService;
        private readonly IResponseService _responseService;


        public NotificationController(INotificationService notificationService, IResponseService responseService)
            : base(notificationService, responseService)
        {
            _notificationService = notificationService;
            _responseService = responseService;
        }

        [HttpGet("GetAllWithSeen")]
        [ProducesResponseType(StatusCodes.Status403Forbidden)]
        [ProducesResponseType(StatusCodes.Status401Unauthorized)]
        [ProducesResponseType(StatusCodes.Status200OK)]
        public async Task<IActionResult> GetAllWithSeen(int? companyId = null, bool? seen = false)
        {

            var data = await _notificationService.GetAllAsync(companyId, seen);

            var ResponseDataDto = new ResponseDataDto
            {
                Code = HttpStatusCode.OK,
                Data = data,
                Message = "Successful"
            };

            return Execute(ResponseDataDto);
        }

        [HttpPut("MarkAsRead")]
        public async Task<IActionResult> MarkAsRead([FromBody] List<int> notificationIds)
        {
            await _notificationService.MarkAsRead(notificationIds);
            return NoContent();
        }

        [HttpPut("DeleteBulk")]
        public async Task<IActionResult> DeleteBulk([FromBody] List<int> notificationIds)
        {
            await _notificationService.DeleteBulk(notificationIds);
            return NoContent();
        }
    }
}
