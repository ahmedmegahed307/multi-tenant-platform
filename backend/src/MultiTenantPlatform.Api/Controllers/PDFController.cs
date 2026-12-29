using Microsoft.AspNetCore.Mvc;
using System.Net;
using MultiTenantPlatform.Application.IServices;
using MultiTenantPlatform.Domain.Models.Common;
using MultiTenantPlatform.Application.DTOs;

namespace MultiTenantPlatform.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class PDFController : ControllerBase
    {
        private readonly IPDFService _pdfService;
        private readonly IResponseService _responseService;


        public PDFController(IPDFService pdfService, IResponseService responseService)
        {
            _pdfService = pdfService;
            _responseService = responseService;
        }

        [HttpPost("SendWorkDocketToClient")]
        [Consumes("multipart/form-data")]
        [ProducesResponseType(StatusCodes.Status403Forbidden)]
        [ProducesResponseType(StatusCodes.Status401Unauthorized)]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status201Created)]
        public async Task<IActionResult> SendWorkDocketToClient([FromForm] WorkDocketDto workDocketDto)
        {
            var attachment = await ConvertPdfToByte(workDocketDto.PDF);
            var response = await _pdfService.SendWorkDocketToClient(attachment, workDocketDto.ClientId);

            return Execute(new ResponseDataDto
            {
                Code = HttpStatusCode.OK,
                Data = response,
                Message = "Success"
            }
            );
        }


        [HttpPost("SendServiceReportToClient")]
        [Consumes("multipart/form-data")]
        [ProducesResponseType(StatusCodes.Status403Forbidden)]
        [ProducesResponseType(StatusCodes.Status401Unauthorized)]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status201Created)]
        public async Task<IActionResult> SendServiceReportToClient([FromForm] ServiceReportDto serviceReportDto)
        {
            var attachment = await ConvertPdfToByte(serviceReportDto.PDF);
            var response = await _pdfService.SendWorkDocketToClient(attachment, serviceReportDto.ClientId);

            return Execute(new ResponseDataDto
            { Code = HttpStatusCode.OK,
                Data = response,
                Message = "Success" }
            );
        }

        private async Task<FileAttachment> ConvertPdfToByte(IFormFile pdfFile)
        {
            // Read the PDF file from the form
            byte[] fileBytes;
            using (var ms = new MemoryStream())
            {
                await pdfFile.CopyToAsync(ms);
                fileBytes = ms.ToArray();
            }
            var attachment = new FileAttachment
            {
                StreamedData = fileBytes,
                Filename = pdfFile.FileName
            };
            return attachment;

        }
        private IActionResult Execute(ResponseDataDto response)
        {
            return _responseService.CreateResponse(response.Code, response.Data, response.Message);
        }
    }
}
