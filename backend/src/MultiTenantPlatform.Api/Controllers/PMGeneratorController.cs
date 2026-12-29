using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Threading.Tasks;
using MultiTenantPlatform.Application.IServices;

namespace MultiTenantPlatform.API.Controllers
{
    [ApiController]
    [Authorize]
    [Route("api/[controller]")]
    public class PMGeneratorController : ControllerBase
    {
        private readonly IPMGeneratorService _pmGeneratorService;

        public PMGeneratorController(
            IPMGeneratorService pmGeneratorService)
        {
            _pmGeneratorService = pmGeneratorService;
        }

        [HttpPost("Preview")]
        public async Task<IActionResult> Preview(
            [FromQuery] int year,
            [FromQuery] int month)
        {
            var visits = await _pmGeneratorService
                .PreviewAsync(year, month);

            return Ok(new
            {
                Code = 200,
                Success = true,
                Data = visits,
                Message = "Success"
            });
        }

        [HttpPost("Generate")]
        public async Task<IActionResult> Generate(
            [FromQuery] int year,
            [FromQuery] int month)
        {
            var result = await _pmGeneratorService
                .GenerateAsync(year, month);

            return Ok(new
            {
                Code = 200,
                Success = true,
                Data = result,
                Message = "Generation run completed."
            });
        }

        [HttpPost("GenerateVisit/{id:int}")]
        public async Task<IActionResult> GenerateVisit(int id)
        {
            var result = await _pmGeneratorService
                .GenerateVisitAsync(id);

            return Ok(new
            {
                Code = 200,
                Success = true,
                Data = result,
                Message = "Visit generation processed."
            });
        }

        [HttpGet("History")]
        public async Task<IActionResult> GetHistory(
            [FromQuery] int? year = null,
            [FromQuery] int? month = null)
        {
            var history = await _pmGeneratorService
                .GetHistoryAsync(year, month);

            return Ok(new
            {
                Code = 200,
                Success = true,
                Data = history,
                Message = "Success"
            });
        }

        [HttpGet("History/{id:int}")]
        public async Task<IActionResult> GetHistoryById(int id)
        {
            var result = await _pmGeneratorService
                .GetHistoryByIdAsync(id);

            return Ok(new
            {
                Code = 200,
                Success = true,
                Data = result,
                Message = "Success"
            });
        }
    }
}