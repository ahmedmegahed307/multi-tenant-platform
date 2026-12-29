using MultiTenantPlatform.Application.DTOs;

namespace MultiTenantPlatform.Application.IServices
{
    public interface IAuthService
    {
        Task<UserDto> GetCurrentUserAsync(int userId);
        Task<UserDto> InitialRegister(RegisterDto registerDto);
        Task<UserDto> Register(RegisterDto registerDto);
        Task ConfirmRegistration(string token);
        Task<(string Jwt, bool IsFirstLogin)> Login(LoginDto loginDto);
        Task<string> MobileLogin(LoginDto loginDto);
        Task  ForgotPassword(string email);
        Task ConfirmCodeSentFromForgotPassword(string email, string guardCode);
        Task<string> ResetPassword(ResetPasswordDto resetPasswordDto);
        Task ChangePassword(ChangePasswordDto changePasswordDto);
        Task ActivateUser(int userId);
    }
}
