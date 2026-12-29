using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Net;
using MultiTenantPlatform.Application.IServices;
using MultiTenantPlatform.Domain.Models.Common;
using MultiTenantPlatform.Application.DTOs;

namespace MultiTenantPlatform.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize]
    public abstract class BaseController<TEntity, TDto> : ControllerBase
        where TEntity : EntityBase
        where TDto : EntityBaseDto
    {
        private readonly IService<TEntity, TDto> _service;
        private readonly IResponseService _responseService;

        protected BaseController(IService<TEntity, TDto> service, IResponseService responseService)
        {
            _service = service;
            _responseService = responseService;
        }



        [HttpGet]
        [ProducesResponseType(StatusCodes.Status403Forbidden)]
        [ProducesResponseType(StatusCodes.Status401Unauthorized)]
        [ProducesResponseType(StatusCodes.Status200OK)]
        public virtual async Task<IActionResult> GetAll(bool? isActive = null, int? companyId = null)
        {
            var dtos = await _service.GetAllAsync(isActive, companyId);

            var responseData = new ResponseDataDto
            {
                Code = HttpStatusCode.OK,
                Data = dtos,
                Message = "Successful"
            };

            return Execute(responseData);
        }

        [HttpGet("{id}")]
        [ProducesResponseType(StatusCodes.Status403Forbidden)]
        [ProducesResponseType(StatusCodes.Status401Unauthorized)]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        public virtual async Task<IActionResult> GetById(int id, int? companyId =null)
        {
            var dto = await _service.GetByIdAsync(id, companyId:companyId);
            return Execute(new ResponseDataDto
            {
                Code = HttpStatusCode.OK,
                Data = dto,
                Message = "Successful"
            });
        }

        [HttpPost]
        [ProducesResponseType(StatusCodes.Status201Created)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [ProducesResponseType(StatusCodes.Status500InternalServerError)]
        public virtual async Task<IActionResult> Create([FromBody] TDto dto)
        {
            var newDto = await _service.AddAsync(dto);

            return Execute(new ResponseDataDto
            {
                Code = HttpStatusCode.Created,
                Data = newDto,
                Message = "Successful"
            });
        }

        [HttpPut("{id}")]
        [ProducesResponseType(StatusCodes.Status204NoContent)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        public virtual async Task<IActionResult> Update(int id, [FromBody] TDto dto)
        {
            await _service.Update(id, dto);
            return Execute(new ResponseDataDto
            {
                Code = HttpStatusCode.NoContent,
                Message = "Successful"
            });
        }

        [HttpDelete("{id}")]
        [ProducesResponseType(StatusCodes.Status204NoContent)]
        [ProducesResponseType(StatusCodes.Status403Forbidden)]
        [ProducesResponseType(StatusCodes.Status401Unauthorized)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        public async Task<IActionResult> Delete(int id)
        {
            _service.Remove(await _service.GetByIdAsync(id));
            return Execute(new ResponseDataDto
            {
                Code = HttpStatusCode.NoContent
            });
        }

        [HttpPost("restore/{id}")]
        public async Task<IActionResult> Restore(int id)
        {
            _service.Restore(await _service.GetByIdAsync(id));
            return Execute(new ResponseDataDto
            {
                Message = "Entity has been restored",
                Code = HttpStatusCode.OK,
            });

        }

        protected IActionResult Execute(ResponseDataDto response)
        {
            return _responseService.CreateResponse(response.Code, response.Data, response.Message);
        }
    }
}
