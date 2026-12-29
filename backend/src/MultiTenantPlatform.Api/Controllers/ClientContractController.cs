using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Threading.Tasks;
using MultiTenantPlatform.Application.IServices;
using MultiTenantPlatform.Application.DTOs;

namespace MultiTenantPlatform.API.Controllers
{
    [ApiController]
    [Authorize]
    [Route("api/[controller]")]
    public class ClientContractController : ControllerBase
    {
        private readonly IClientContractService _clientContractService;

        public ClientContractController(
            IClientContractService clientContractService)
        {
            _clientContractService = clientContractService;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll(
            [FromQuery] int? clientId = null,
            [FromQuery] bool? isActive = null)
        {
            var contracts = await _clientContractService
                .GetAllAsync(clientId, isActive);

            return Ok(new
            {
                Code = 200,
                Success = true,
                Data = contracts,
                Message = "Success"
            });
        }

        [HttpGet("{id:int}")]
        public async Task<IActionResult> GetById(int id)
        {
            var contract = await _clientContractService
                .GetByIdAsync(id);

            return Ok(new
            {
                Code = 200,
                Success = true,
                Data = contract,
                Message = "Success"
            });
        }

        [HttpPost]
        public async Task<IActionResult> Create(
            [FromBody] ClientContractDto dto)
        {
            var contract = await _clientContractService
                .AddAsync(dto);

            return CreatedAtAction(
                nameof(GetById),
                new { id = contract.Id },
                new
                {
                    Code = 201,
                    Success = true,
                    Data = contract,
                    Message = "Contract created successfully."
                });
        }

        [HttpPut("{id:int}")]
        public async Task<IActionResult> Update(
            int id,
            [FromBody] ClientContractDto dto)
        {
            var contract = await _clientContractService
                .UpdateAsync(id, dto);

            return Ok(new
            {
                Code = 200,
                Success = true,
                Data = contract,
                Message = "Contract updated successfully."
            });
        }

        [HttpPut("{id:int}/Status")]
        public async Task<IActionResult> UpdateStatus(
            int id,
            [FromQuery] bool? isActive)
        {
            if (!isActive.HasValue)
            {
                return BadRequest(new
                {
                    Code = 400,
                    Success = false,
                    Message = "Contract status is required."
                });
            }

            var contract = await _clientContractService
                .UpdateStatusAsync(id, isActive.Value);

            return Ok(new
            {
                Code = 200,
                Success = true,
                Data = contract,
                Message = isActive.Value
                    ? "Contract activated successfully."
                    : "Contract deactivated successfully."
            });
        }

        [HttpDelete("{id:int}")]
        public async Task<IActionResult> Remove(int id)
        {
            await _clientContractService.RemoveAsync(id);

            return Ok(new
            {
                Code = 200,
                Success = true,
                Data = (object?)null,
                Message = "Contract deleted successfully."
            });
        }
    }
}