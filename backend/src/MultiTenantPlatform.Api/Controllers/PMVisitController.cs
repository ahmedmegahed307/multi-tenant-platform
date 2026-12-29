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
    public class PMVisitController : ControllerBase
    {
        private readonly IPMVisitService _pmVisitService;

        public PMVisitController(
            IPMVisitService pmVisitService)
        {
            _pmVisitService = pmVisitService;
        }

        [HttpGet("{id:int}")]
        public async Task<IActionResult> GetById(int id)
        {
            var visit = await _pmVisitService.GetByIdAsync(id);

            return Ok(new
            {
                Code = 200,
                Success = true,
                Data = visit,
                Message = "Success"
            });
        }

        [HttpPut("{id:int}")]
        public async Task<IActionResult> Update(
            int id,
            [FromBody] PMVisitDto dto)
        {
            var visit = await _pmVisitService.UpdateAsync(id, dto);

            return Ok(new
            {
                Code = 200,
                Success = true,
                Data = visit,
                Message = "Visit updated successfully."
            });
        }
    }
}