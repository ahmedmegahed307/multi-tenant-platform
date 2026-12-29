using Microsoft.AspNetCore.Mvc;
using System.Net;
using MultiTenantPlatform.Application.IServices;
using MultiTenantPlatform.Application.DTOs;

namespace MultiTenantPlatform.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ReportController : ControllerBase
    {
        private readonly IReportService _reportService;
        private readonly IResponseService _responseService;


        public ReportController(IReportService reportService, IResponseService responseService)
        {
            _reportService = reportService;
            _responseService = responseService;
        }
        #region JobQueryStart
        [HttpGet("GetJobQueryData")]
        [ProducesResponseType(StatusCodes.Status403Forbidden)]
        [ProducesResponseType(StatusCodes.Status401Unauthorized)]
        [ProducesResponseType(StatusCodes.Status200OK)]
        public async Task<IActionResult> GetJobQueryData([FromQuery] JobQueryFilterDto jobQueryFilterDto)
        {
            var data = await _reportService.GetJobQueryReportData(jobQueryFilterDto);
            var responseDataDto = new ResponseDataDto
            {
                Code = HttpStatusCode.OK,
                Data = data,
                Message = "Successful"
            };

            return Execute(responseDataDto);
        }
        #endregion JobQueryEnd

       
        #region TimeSheetStart
        [HttpPost("GetTimeSheetData")]
        [ProducesResponseType(StatusCodes.Status403Forbidden)]
        [ProducesResponseType(StatusCodes.Status401Unauthorized)]
        [ProducesResponseType(StatusCodes.Status200OK)]
        public async Task<IActionResult> GetTimeSheetData(TimeSheetFilterDto timeSheetFilterDto)
        {
            var data = await _reportService.GetTimeSheetReportData(timeSheetFilterDto);

            return Execute (new ResponseDataDto
            {
                Code = HttpStatusCode.OK,
                Data = data,
                Message = "Successful"
            });
        }
        #endregion TimeSheetEnd

        private IActionResult Execute(ResponseDataDto response)
        {
            return _responseService.CreateResponse(response.Code, response.Data, response.Message);
        }
    }
}
