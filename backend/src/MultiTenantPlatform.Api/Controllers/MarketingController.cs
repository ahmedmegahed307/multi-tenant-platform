using System.Net;
using Microsoft.AspNetCore.Mvc;
using MultiTenantPlatform.Application.DTOs;
using MultiTenantPlatform.Application.IServices;

namespace MultiTenantPlatform.API.Controllers
{
    [ApiController]
    public class MarketingController : ControllerBase
    {
        private readonly IResponseService _responseService;
        private readonly IMarketingService _marketingService;

        public MarketingController(IMarketingService marketingService, IResponseService responseService)
        {
            _marketingService = marketingService;
            _responseService = responseService;
        }

        [HttpPost("api/[controller]/ContactUsMessage")]
        [ProducesResponseType(StatusCodes.Status201Created)]
        public async Task<IActionResult> CreateContactUsMessage(ContactUsMessageDto contactUsMessageDto)
        {
            var newContactUsMessage = await _marketingService.CreateContactUsMessageAsync(contactUsMessageDto);

            return _responseService.CreateResponse(HttpStatusCode.Created, newContactUsMessage, "Successful");
        }
    }
}
