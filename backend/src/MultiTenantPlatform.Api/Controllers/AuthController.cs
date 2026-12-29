using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;
using System.Net;
using MultiTenantPlatform.Application.IServices;
using MultiTenantPlatform.Shared.DTOs;
using System.Security.Claims;
using MultiTenantPlatform.Shared.Entities.CurrentUser;

namespace MultiTenantPlatform.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AuthController : ControllerBase
    {
        private readonly IResponseService _responseService;
        private readonly IAuthService _authService;

        public AuthController(IResponseService responseService, IAuthService authService)
        {
            _responseService = responseService;
            _authService = authService;
        }
        [HttpGet("GetCurrentUser")]
        [ProducesResponseType(StatusCodes.Status403Forbidden)]
        [ProducesResponseType(StatusCodes.Status401Unauthorized)]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        public async Task<IActionResult> GetCurrent()
        {
            var currentUser = GetCurrentUser();
            var data = await _authService.GetCurrentUserAsync(currentUser.UserId);
            return _responseService.CreateResponse(HttpStatusCode.OK, data, "Success");
        }
        // Registers a new user(admin) along with a new company from signup page.
        [HttpPost("InitialRegister")]
        public async Task<IActionResult> InitialRegister(RegisterDto initialRegisterDto)
        {
            var data = await _authService.InitialRegister(initialRegisterDto);
            return _responseService.CreateResponse(HttpStatusCode.OK, data, "Success");
        }

        // Registers a new user(admin or engineer) from CreateUser page.
        [HttpPost("Register")]
        public async Task<IActionResult> Register(RegisterDto registerDto)
        {
            var data = await _authService.Register(registerDto);
            return _responseService.CreateResponse(HttpStatusCode.OK, data, "Success");
        }

        [HttpPut("ActivateUser/{userId}")]
        public async Task<IActionResult> ActivateUser(int userId)
        {
            await _authService.ActivateUser(userId);

            return _responseService.CreateResponse(
                HttpStatusCode.OK,
                "User activated successfully"
            );
        }
        [AllowAnonymous]
        [HttpPost("ConfirmRegistration")]
        public async Task<IActionResult> ConfirmRegistration([FromBody]string token)
        {
            if (string.IsNullOrWhiteSpace(token))
                return BadRequest("Confirmation token is required.");
            await _authService.ConfirmRegistration(token);
            return _responseService.CreateResponse(HttpStatusCode.OK, null, "Your account has been successfully confirmed.");
        }

        [AllowAnonymous]
        [HttpPost("Login")]
        public async Task<IActionResult> Login([FromBody] LoginDto loginDto)
        {
            var (jwt, isFirstLogin) = await _authService.Login(loginDto);
            return _responseService.CreateResponse(HttpStatusCode.OK, jwt, isFirstLogin ? "Success_First_Login" : "Success");
        }

        [AllowAnonymous]
        [HttpPost("MobileLogin")]
        public async Task<IActionResult> MobileLogin([FromBody] LoginDto loginDto)
        {
            var jwt = await _authService.MobileLogin(loginDto);
            return _responseService.CreateResponse(HttpStatusCode.OK, jwt,"Success");
        }

        [HttpPost("ForgotPassword")]
        public async Task<IActionResult> ForgotPassword(string email)
        {
            await _authService.ForgotPassword(email);

            // If no exception was thrown, the operation was successful
            return _responseService.CreateResponse(HttpStatusCode.OK, null, "We have successfully sent a guard code. Please check your email.");
        }


        [HttpPost("ConfirmCode")]
        public async Task<IActionResult> ConfirmCode(string email, string guardCode)
        {
            await _authService.ConfirmCodeSentFromForgotPassword(email, guardCode);
            return _responseService.CreateResponse(HttpStatusCode.OK, null, "Success");
        }

        [HttpPost("ResetPassword")]
        public async Task<IActionResult> ResetPassword(ResetPasswordDto resetPasswordDto)
        {
            var jwt = await _authService.ResetPassword(resetPasswordDto);
            return _responseService.CreateResponse(HttpStatusCode.OK, jwt, "Successful");
        }

        [Authorize]
        [HttpPost("ChangePassword")]
        public async Task<IActionResult> ChangePassword(ChangePasswordDto changePasswordDto)
        {
            await _authService.ChangePassword(changePasswordDto);
            return _responseService.CreateResponse(HttpStatusCode.OK, null, "Successful");
        }

        private CurrentUser GetCurrentUser()
        {
            try
            {
                ClaimsPrincipal user = HttpContext.User;
                int userId = Convert.ToInt32(HttpContext?.User?.FindFirst("userId")?.Value);
                string? userEmail = user.FindFirst(ClaimTypes.Email).Value;

                return new CurrentUser
                {
                    UserId = userId,
                    UserEmail = userEmail
                };
            }
            catch (Exception ex)
            {
                throw new Exception("User isn't authorized", ex);
            }
        }
    }
}
