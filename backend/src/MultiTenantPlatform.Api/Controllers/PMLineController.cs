using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System;
using System.Threading.Tasks;
using MultiTenantPlatform.Application.IServices;
using MultiTenantPlatform.Application.DTOs;

namespace MultiTenantPlatform.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class PMLineController : ControllerBase
    {
        private readonly IPMLineService _pmLineService;

        public PMLineController(
            IPMLineService pmLineService)
        {
            _pmLineService = pmLineService;
        }

        [HttpGet("Contract/{clientContractId:int}")]
        public async Task<IActionResult> GetAllByContractId(
            int clientContractId)
        {
            var lines = await _pmLineService
                .GetAllByContractIdAsync(clientContractId);

            return Ok(new
            {
                Code = 200,
                Success = true,
                Data = lines,
                Message = "Success"
            });
        }

        [HttpGet("{id:int}")]
        public async Task<IActionResult> GetById(int id)
        {
            var line = await _pmLineService
                .GetByIdAsync(id);

            return Ok(new
            {
                Code = 200,
                Success = true,
                Data = line,
                Message = "Success"
            });
        }

        [HttpPost]
        public async Task<IActionResult> Create(
            [FromBody] PMLineDto dto)
        {
            var line = await _pmLineService
                .AddAsync(dto);

            return CreatedAtAction(
                nameof(GetById),
                new { id = line.Id },
                new
                {
                    Code = 201,
                    Success = true,
                    Data = line,
                    Message = "PM Line created successfully."
                });
        }

        [HttpPut("{id:int}")]
        public async Task<IActionResult> Update(
            int id,
            [FromBody] PMLineDto dto)
        {
            var line = await _pmLineService
                .UpdateAsync(id, dto);

            return Ok(new
            {
                Code = 200,
                Success = true,
                Data = line,
                Message = "PM Line updated successfully."
            });
        }

        [HttpGet("{id:int}/Visits")]
        public async Task<IActionResult> GetVisits(int id)
        {
            var visits = await _pmLineService
                .GetVisitsAsync(id);

            return Ok(new
            {
                Code = 200,
                Success = true,
                Data = visits,
                Message = "Success"
            });
        }

        [HttpPost("{id:int}/RecalculateVisits")]
        public async Task<IActionResult> RecalculateVisits(
            int id,
            [FromQuery] DateOnly? throughDate = null)
        {
            var visits = await _pmLineService
                .RecalculateVisitsAsync(id, throughDate);

            return Ok(new
            {
                Code = 200,
                Success = true,
                Data = visits,
                Message = "Visits recalculated successfully."
            });
        }
    }
}