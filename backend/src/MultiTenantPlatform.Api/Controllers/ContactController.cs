using Microsoft.AspNetCore.Mvc;
using System.Net;
using MultiTenantPlatform.Application.IServices;

using MultiTenantPlatform.Domain.Models.Entities;
using MultiTenantPlatform.Application.DTOs;

namespace MultiTenantPlatform.API.Controllers
{
    public class ContactController : BaseController<Contact,ContactDto>
    {
        private readonly IContactService _contactService;
        public ContactController(IContactService contactService, IResponseService responseService) : base(contactService, responseService)
        {
            _contactService = contactService;
        }


        [HttpGet("GetAllByClientId")]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        [ProducesResponseType(StatusCodes.Status401Unauthorized)]
        [ProducesResponseType(StatusCodes.Status200OK)]
        public async Task<IActionResult> GetAllByClientId(int clientId, int companyId)
        {
                var data = await _contactService.GetAllByClientId(clientId, companyId);
                return Execute(new ResponseDataDto
                {
                    Code = HttpStatusCode.OK,
                    Data = data,
                    Message = "success"
                });
        }

    }
}
