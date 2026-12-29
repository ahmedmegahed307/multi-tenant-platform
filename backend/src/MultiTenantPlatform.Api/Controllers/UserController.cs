using Microsoft.AspNetCore.Mvc;
using System.Net;
using System.Security.Claims;
using MultiTenantPlatform.Application.IServices;
using MultiTenantPlatform.Shared.Entities.CurrentUser;
using MultiTenantPlatform.Shared.DTOs;
using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.API.Controllers
{
    public class UserController : BaseController<User, UserDto>
    {
        private readonly IUserService _userService;
        private readonly IBlobService _blobService;
        public UserController(IUserService userService, IBlobService blobService, IResponseService responseService)
            : base(userService, responseService)
        {
            _userService = userService;
            _blobService = blobService;
        }

        [HttpGet("GetAllUsers")]
        [ProducesResponseType(StatusCodes.Status403Forbidden)]
        [ProducesResponseType(StatusCodes.Status401Unauthorized)]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        public async Task<IActionResult> GetAllUsers(bool isActive, int companyId)
        {
            var users = await _userService.GetAllUsers(isActive, companyId);
            return Execute(new ResponseDataDto
            {
                Code = HttpStatusCode.OK,
                Data = users,
                Message = "Successful"
            });
        }

        [HttpGet("GetAllEngineers")]
        [ProducesResponseType(StatusCodes.Status403Forbidden)]
        [ProducesResponseType(StatusCodes.Status401Unauthorized)]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        public async Task<IActionResult> GetAllEngineers(bool isActive, int companyId)
        {
            var engineers = await _userService.GetAllEngineers(isActive,companyId);
            return Execute(new ResponseDataDto
            {
                Code = HttpStatusCode.OK,
                Data = engineers,
                Message = "Successful"
            });
        }

       
        [HttpGet("GetByEmail")]
        [ProducesResponseType(StatusCodes.Status403Forbidden)]
        [ProducesResponseType(StatusCodes.Status401Unauthorized)]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        public IActionResult GetByEmail(string email, int companyId)
        {
            var dto =  _userService.GetByEmail(email,companyId);

            if (dto == null)
                return Execute(new ResponseDataDto
                {
                    Code = HttpStatusCode.BadRequest,
                    Message = "User does not exists"
                });

            return Execute(new ResponseDataDto
            {
                Code = HttpStatusCode.OK,
                Data = dto,
                Message = "Successful"
            });
        }


        [HttpPut("{userId}/UploadPhoto")]
        [Consumes("multipart/form-data")]
        [ProducesResponseType(StatusCodes.Status204NoContent)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [ProducesResponseType(StatusCodes.Status200OK)]
        public async Task<IActionResult> UploadPhoto(int userId, IFormFile userPhoto)
        {
            await _userService.UpdatePhoto(userId, userPhoto);
                return Execute(new ResponseDataDto
                {
                    Code = HttpStatusCode.Created,
                    Message = "Successful"
                });
        }

        //delete photo
        [HttpDelete("DeletePhoto/{userId}")]
        [ProducesResponseType(StatusCodes.Status204NoContent)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [ProducesResponseType(StatusCodes.Status200OK)]
        public async Task<IActionResult> DeletePhoto(int userId)
        {
            await _userService.DeletePhoto(userId);
            return Execute(new ResponseDataDto
            {
                Code = HttpStatusCode.OK,
                Message = "Successful"
            });
        }
}
}
