using Microsoft.AspNetCore.Mvc;
using System.Net;
using MultiTenantPlatform.Application.IServices;
using MultiTenantPlatform.Domain.Models.Entities;
using MultiTenantPlatform.Application.DTOs;


namespace MultiTenantPlatform.API.Controllers
{

    public class ClientController : BaseController<Client, ClientDto>
    {
        private readonly IClientService _clientService;


        public ClientController(IClientService clientService, IResponseService responseService)
            : base(clientService, responseService)
        {
            _clientService = clientService;
        }


        [HttpGet("GetAll")]
        [ProducesResponseType(StatusCodes.Status403Forbidden)]
        [ProducesResponseType(StatusCodes.Status401Unauthorized)]
        [ProducesResponseType(StatusCodes.Status200OK)]
        public async Task<IActionResult> GetAll(bool? isActive = null, int? companyId = null)
        {
            var data = await _clientService.GetAllAsync(isActive, companyId);

            return Execute(new ResponseDataDto
            {
                Code = HttpStatusCode.OK,
                Data = data,
                Message = "success"
            });
        }

        [HttpGet("{id}")]
        [ProducesResponseType(StatusCodes.Status403Forbidden)]
        [ProducesResponseType(StatusCodes.Status401Unauthorized)]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        public override async Task<IActionResult> GetById(int id, int? companyId = null)
        {
            var data = await _clientService.GetByIdAsync(id, "Contacts,Assets.AssetType,ParentClient,ChildClients", companyId);
            return Execute(new ResponseDataDto
            {
                Code = HttpStatusCode.OK,
                Data = data,
                Message = "success"
            });
        }

        [HttpPost]
        [ProducesResponseType(StatusCodes.Status201Created)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [ProducesResponseType(StatusCodes.Status500InternalServerError)]
        public override async Task<IActionResult> Create(ClientDto dto)
        {
                var data = await _clientService.AddClientAsync(dto);

                return Execute(new ResponseDataDto
                {
                    Code = HttpStatusCode.Created,
                    Data = data,
                    Message = "success"
                });
           
        }

        [HttpPost("ImportExcel")]
        [Consumes("multipart/form-data")]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        public async Task<IActionResult> ImportExcel(IFormFile file)
        {
            if (file == null || file.Length == 0)
            {
                return BadRequest("Please upload an Excel file.");
            }

            var extension = Path.GetExtension(file.FileName).ToLowerInvariant();

            if (extension != ".xlsx")
            {
                return BadRequest("Only .xlsx files are supported.");
            }

            using var stream = file.OpenReadStream();

            var result = await _clientService.ImportClientsAsync(stream);

            return Execute(new ResponseDataDto
            {
                Code = HttpStatusCode.OK,
                Data = result,
                Message = "Clients imported successfully"
            });
        }

    }
}
