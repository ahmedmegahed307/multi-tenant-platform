using Microsoft.AspNetCore.Mvc;
using System.Net;
using MultiTenantPlatform.Application.IServices;

using MultiTenantPlatform.Domain.Models.Entities;
using MultiTenantPlatform.Application.DTOs;

namespace MultiTenantPlatform.API.Controllers
{
    public class MSDataController : BaseController<MSData, MSDataDto>
    {
        private readonly IMSDataService _msDataService;

        public MSDataController(IMSDataService msDataService, IResponseService responseService) : base(msDataService, responseService)
        {
            _msDataService = msDataService;
        }

        [HttpPost("BatchCreate")]
        public async Task<IActionResult> BatchCreateMSData(IEnumerable<MSDataDto> dto)
        {
            await _msDataService.BatchCreateMSData(dto);

          
                return Execute(new ResponseDataDto
                {
                    Code = HttpStatusCode.Created,
                    Message = "success"
                });
          
        }


        [HttpPut("BatchUpdate")]
        public async Task<IActionResult> BatchUpdateMSData(IEnumerable<MSDataDto> dto)
        {
                 await _msDataService.BatchUpdateMSData(dto);

                return Execute(new ResponseDataDto
                {
                    Code = HttpStatusCode.OK,
                    Message = "success"
                });
            
        }
    }
}
