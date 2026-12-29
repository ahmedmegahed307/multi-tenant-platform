using AutoMapper;
using Microsoft.IdentityModel.Tokens;
using MultiTenantPlatform.Application.IServices;
using System.Security.Claims;
using System.Text;
using MultiTenantPlatform.Domain.Repositories;
using MultiTenantPlatform.Domain.UnitOfWork;
using MultiTenantPlatform.Shared.DTOs;
using MultiTenantPlatform.Shared.Enums;
using MultiTenantPlatform.Shared.Helper;
using Microsoft.AspNetCore.Http;
using Microsoft.Extensions.Configuration;
using System.IdentityModel.Tokens.Jwt;
using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Application.Services
{
    public class AuthService : IAuthService
    {
        private readonly IUserService _userService;
        private readonly ICompanyService _companyService;
        //private readonly IEmailService _emailService;
        private readonly IMapper _mapper;
        private readonly IResponseService _responseService;
        private readonly IConfiguration Configuration;
        private readonly ISampleDataService _sampleDataService;
        private readonly IUnitOfWork _unitOfWork;
        private readonly IHttpContextAccessor _httpContextAccessor;
        public AuthService(IUserService userService,
            ICompanyService companyService,
            IEmailService emailService,
            IMapper mapper,
            IResponseService responseService,
            IConfiguration configuration,
            ISampleDataService sampleDataService,
            IUnitOfWork unitOfWork,
            IHttpContextAccessor httpContextAccessor

            )
        {
            _userService = userService;
            _companyService = companyService;
          //  _emailService = emailService;
            _mapper = mapper;
            _responseService = responseService;
            Configuration = configuration;
            _sampleDataService = sampleDataService;
            _unitOfWork = unitOfWork;
            _httpContextAccessor = httpContextAccessor;

        }
        public async Task<UserDto> GetCurrentUserAsync(int userId)
        {
            if (userId == 0)
            {
                throw new InvalidOperationException("User doesn't exists.");
            }
            var data = await _userService.GetByIdAsync(userId, "UserRole,Company");
            return data;
        }
        public async Task<UserDto> InitialRegister(RegisterDto registerDto)
        {
            if (registerDto == null)
                throw new InvalidOperationException("Data sent is incorrect");

            if (await _userService.IsExist(registerDto.Email))
                throw new InvalidOperationException("Email already exists.");

            if (await _companyService.IsNameExist(registerDto.CompanyName!))
                throw new InvalidOperationException("Company name already exists.");

            var confirmationToken = Guid.NewGuid().ToString();
            var user = await CreateUserAndCompanyWithInitialRegisterAsync(registerDto, confirmationToken);
            //when sendgrid is implemented, uncomment the below line to send email to user

            // Send confirmation email
            //var frontendUrl = Configuration["AppSettings:FrontendUrl"];
            //var confirmationLink = $"{frontendUrl}/confirm?token={confirmationToken}";
            //var subject = "Confirm Your Registration";
            //var body = NewConfirmationEmailBody(user, confirmationLink);
            //await _emailService.SendEmail(new List<string> { user.Email! }, subject, body);

            //new user email to managers
            //if (!(registerDto.Email.ToLower().Contains("test")))
            //{
            //    var managerSubject = "New User Joined UKFS Free Trial";
            //    var managerBody = sendNewUserJoinedEmailToManager(registerDto);
            //    await _emailService.SendEmail(new List<string> { Configuration["AppSettings:EmailTo"] }, managerSubject, managerBody);
            //}
            return _mapper.Map<UserDto>(user);
        }

        public async Task ConfirmRegistration(string token)
        {
            try
            {
                var user = await _unitOfWork.UserRepository.GetByConfirmationTokenAsync(token);
                if (user == null || user.IsActive)
                    throw new InvalidOperationException("Invalid or expired confirmation token.");

                user.IsActive = true;
                user.IsFirstLogin = true;
                user.GeneratedPassword = null; // Clear the token

                if (user.Company != null)
                {
                    user.Company.IsActive = true; // Activate the company
                }
                //  await _sampleDataService.GenerateSampleData(user); // Generate sample data

                _unitOfWork.UserRepository.Update(user);
                await _unitOfWork.CommitAsync();
            }
            catch (Exception ex)
            {
                var msg = ex;
                throw new InvalidOperationException("An error occurred while confirming registration: " + ex.Message);
            }
        }

        private string NewConfirmationEmailBody(User user, string confirmationLink)
        {
            return $@"
            <div>
                <h2>Welcome to UKFS</h2>
                <p>Hi {user.FirstName},</p>
                <p>Thank you for registering with MultiTenantPlatform. Please confirm your email address by clicking the button below:</p>
                <a href='{confirmationLink}' style='padding:10px; background-color:#00ABB6; color:white; text-decoration:none;'>Confirm Your Email</a>
                <p>If you did not request this registration, please ignore this email.</p>
            </div>";
        }




        public async Task<UserDto> Register(RegisterDto registerDto)
        {
            if (await _userService.IsExist(registerDto.Email))
            {
                throw new InvalidOperationException("Email already exists.");
            }

            // Set user activation status
            registerDto.IsActive = registerDto.ActivateNow;

            var user = await CreateUserAsync(registerDto);

            // Only send email if user should be activated immediately
            if (registerDto.ActivateNow)
            {
                var subject = "Welcome to " + user.Company!.Name;
                string body;

                if (user.UserRoleId == (int)UserRoleEnum.Admin)
                {
                    var loginUrl = GetLoginUrl();
                    body = NewAdminUserEmailBody(
                        _mapper.Map<User>(user),
                        loginUrl
                    );
                }
                else
                {
                    body = NewEngineerUserEmailBody(
                        _mapper.Map<User>(user)
                    );
                }

                var emailsTo = new List<string> { user.Email! };

                //await _emailService.SendEmail(emailsTo, subject, body);
            }

            return _mapper.Map<UserDto>(user);
        }

        public async Task ActivateUser(int userId)
        {
            var user = await _unitOfWork.UserRepository.GetByIdAsync(userId, "Company");

            if (user == null)
                throw new KeyNotFoundException("User not found.");

            user.IsActive = true;

            await _unitOfWork.CommitAsync();

            // Send welcome email upon activation
            var subject = "Welcome to " + user.Company!.Name;

            string body;

            if (user.UserRoleId == (int)UserRoleEnum.Admin)
            {
                var loginUrl = GetLoginUrl();
                body = NewAdminUserEmailBody(user, loginUrl);
            }
            else
            {
                body = NewEngineerUserEmailBody(user);
            }

            //await _emailService.SendEmail(
            //    new List<string> { user.Email! },
            //    subject,
            //    body
            //);
        }
        public async Task<(string Jwt, bool IsFirstLogin)> Login(LoginDto loginDto)
        {
            if (!await _userService.IsExist(loginDto.Email))
            {
                throw new InvalidOperationException("Invalid Email or Password. Please try again.");
            }

            var user = _unitOfWork.UserRepository.Where(u => u.Email == loginDto.Email && u.IsActive,"UserRole").Result.FirstOrDefault();
            if (user == null || !BCrypt.Net.BCrypt.Verify(loginDto.Password, user.PasswordHash))
            {
                throw new UnauthorizedAccessException("Invalid Email or Password. Please try again.");
            }

            // Generate sample data for user if first login
            bool isFirstLogin = false;
            if (user.IsFirstLogin)
            {
                isFirstLogin = true;
                //    await _sampleDataService.GenerateSampleData(user);
                user.IsFirstLogin = false;
                _unitOfWork.UserRepository.Update(user);
                await _unitOfWork.CommitAsync();
            }

            var jwt = CreateToken(user);
            return (jwt, isFirstLogin);
        }

        public async Task<string> MobileLogin(LoginDto loginDto)
        {
            if (!await _userService.IsExist(loginDto.Email))
            {
                throw new InvalidOperationException("Invalid Email or Password. Please try again.");
            }

            var user = _unitOfWork.UserRepository.Where(u => u.Email == loginDto.Email && u.UserRoleId == (int)UserRoleEnum.Engineer,"UserRole").Result.FirstOrDefault();
            if (user == null || !BCrypt.Net.BCrypt.Verify(loginDto.Password, user.PasswordHash))
            {
                throw new UnauthorizedAccessException("Invalid Email or Password. Please try again.");
            }

            return CreateToken(user);
        }


        public async Task ForgotPassword(string email)
        {
            if (!await _userService.IsExist(email))
                throw new InvalidOperationException("User doesn't exist.");


            var user = _unitOfWork.UserRepository.Where(u => u.Email == email,"UserRole").Result.FirstOrDefault();
            if (user == null)
                throw new InvalidOperationException("User doesn't exist.");

            var manager = new PasswordHelper();
            int resetPassword = manager.GenerateResetPasswordKey();
            Guid resetKeyGuid = manager.GenerateResetKeyGuid(resetPassword);
            user.ResetPasswordKey = resetKeyGuid;
            user.ResetPasswordKeyValidToDate = DateTime.Now.AddHours(1);
            await _unitOfWork.CommitAsync();
            var subject = "Reset Password Request";
            var body = GenerateEmailBody(user.FirstName, resetPassword.ToString(), "You recently requested to reset your password. Here is your guard code to reset your password.");

        //    return await _emailService.SendEmail(new List<string> { email }, subject, body);
        }

        public async Task ConfirmCodeSentFromForgotPassword(string email, string guardCode)
        {
            var user = _unitOfWork.UserRepository.Where(u => u.Email == email,"UserRole").Result.FirstOrDefault();

            if (user == null)
            {
                throw new InvalidOperationException("User doesn't exist.");
            }

            var manager = new PasswordHelper();
            bool match = manager.IsMatch(guardCode, user.ResetPasswordKey!.Value);

            if (!match)
            {
                throw new InvalidOperationException("Invalid reset password code.");
            }

            if (user.ResetPasswordKeyValidToDate < DateTime.Now)
            {
                throw new InvalidOperationException("Reset password code is expired.");
            }
        }


        public async Task<string> ResetPassword(ResetPasswordDto resetPasswordDto)
        {
            var user = _unitOfWork.UserRepository.Where(u => u.Email == resetPasswordDto.Email,"UserRole").Result.FirstOrDefault();
            if (user == null)
            {
                throw new InvalidOperationException("User doesn't exist.");
            }

            var manager = new PasswordHelper();
            bool match = manager.IsMatch(resetPasswordDto.ResetPasswordCode, user.ResetPasswordKey.Value);
            if (!match)
            {
                throw new InvalidOperationException("Invalid reset password code.");
            }

            if (user.ResetPasswordKeyValidToDate < DateTime.Now)
            {
                throw new InvalidOperationException("Reset password code is expired.");
            }

            user.PasswordHash = BCrypt.Net.BCrypt.HashPassword(resetPasswordDto.Password);
            user.ResetPasswordKey = null;
            user.ResetPasswordKeyValidToDate = null;
            _unitOfWork.UserRepository.Update(user);
            await _unitOfWork.CommitAsync();
            var jwt = CreateToken(user);
            return jwt;
        }

        public async Task ChangePassword(ChangePasswordDto changePasswordDto)
        {
            if (changePasswordDto == null)
            {
                throw new InvalidOperationException("Unexpected request.");
            }

            var UserDB = _unitOfWork.UserRepository.Where(u => u.Email == changePasswordDto.Email,"UserRole").Result.FirstOrDefault();
            if (UserDB == null)
            {
                throw new InvalidOperationException("User does not exist.");
            }


            if (string.IsNullOrEmpty(changePasswordDto.CurrentPassword) ||
                !BCrypt.Net.BCrypt.Verify(changePasswordDto.CurrentPassword, UserDB.PasswordHash))
            {
                throw new UnauthorizedAccessException("Current password is incorrect.");
            }

            UserDB.PasswordHash = BCrypt.Net.BCrypt.HashPassword(changePasswordDto.NewPassword);
            UserDB.ResetPasswordKey = null;
            UserDB.ResetPasswordKeyValidToDate = null;
            _unitOfWork.UserRepository.Update(UserDB);
            await _unitOfWork.CommitAsync();
        }




        private async Task<User> CreateUserAsync(RegisterDto dto)
        {
            var generatedPassword = GenerateTemporaryPassword();
            var company = await _unitOfWork.CompanyRepository.GetByIdAsync(dto.CompanyId!.Value);
            await _unitOfWork.CommitAsync();
            var user = new User
            {
                IsFirstLogin = false,
                FirstName = dto.FirstName,
                LastName = dto.LastName,
                Phone = dto.Phone,
                Email = dto.Email,
                IsActive = dto.IsActive,
                UserRoleId = dto.UserRoleId!.Value,
                Company = company,
                GeneratedPassword = generatedPassword,
                PasswordHash = BCrypt.Net.BCrypt.HashPassword(generatedPassword),
            };

            var createdUser = await _unitOfWork.UserRepository.AddAsync(user);
            await _unitOfWork.CommitAsync();
            return createdUser;
        }

        private async Task<User> CreateUserAndCompanyWithInitialRegisterAsync(
           RegisterDto dto,
           string confirmationToken)
        {
            var company = new Company
            {
                Name = dto.CompanyName!,
                IsActive = true,
                PrimaryIndustry = dto.PrimaryIndustry
            };

            var newCompany = await _unitOfWork.CompanyRepository.AddAsync(company);

            // Save company to generate its ID
            await _unitOfWork.CommitAsync();

            var user = new User
            {
                FirstName = dto.FirstName,
                LastName = dto.LastName,
                Email = dto.Email,
                IsActive = true,
                UserRoleId = (int)UserRoleEnum.Admin,
                Company = newCompany,
                PasswordHash = BCrypt.Net.BCrypt.HashPassword(dto.Password),
                GeneratedPassword = confirmationToken,
                IsFirstLogin = true
            };

            var createdUser = await _unitOfWork.UserRepository.AddAsync(user);

            // Create default SLAs
            var defaultSLAs = new List<SLA>
                    {
                        new SLA
                        {
                            CompanyId = newCompany.Id,
                            Priority = "High",
                            CompletionTimeTarget = 60,
                            IsActive = true
                        },
                        new SLA
                        {
                            CompanyId = newCompany.Id,
                            Priority = "Medium",
                            CompletionTimeTarget = 1440,
                            IsActive = true
                        },
                        new SLA
                        {
                            CompanyId = newCompany.Id,
                            Priority = "Low",
                            CompletionTimeTarget = 2400,
                            IsActive = true
                        },
                        new SLA
                        {
                            CompanyId = newCompany.Id,
                            Priority = "NO SLA",
                            CompletionTimeTarget = 0,
                            IsActive = true
                        }
                    };

            await _unitOfWork.SLARepository.AddRangeAsync(defaultSLAs);

            await _unitOfWork.CommitAsync();

            return createdUser;
        }

        private string GenerateTemporaryPassword()
        {
            var manager = new PasswordHelper();
            return manager.GeneratedPasswordKey();
        }

        private string CreateToken(User user)
        {
            if (user.UserRole == null)
                throw new InvalidOperationException("User role is missing.");

            var claims = new List<Claim>
                    {
                        new Claim(ClaimTypes.Email, user.Email),
                        new Claim("userId", user.Id.ToString()),
                        new Claim("companyId", user.CompanyId.ToString()),
                        new Claim("roleId", user.UserRoleId.ToString()),
                        new Claim(ClaimTypes.Role, user.UserRole.Role)
                    };

            var key = new SymmetricSecurityKey(
                Encoding.UTF8.GetBytes(
                    Configuration["AppSettings:Token"]!));

            var creds = new SigningCredentials(
                key, SecurityAlgorithms.HmacSha512Signature);

            var token = new JwtSecurityToken(
                claims: claims,
                expires: DateTime.UtcNow.AddHours(8),
                signingCredentials: creds);

            return new JwtSecurityTokenHandler().WriteToken(token);
        }
        private string NewCompanyEmailBody(User user)
        {

            var body = $@"
                        <!DOCTYPE html>
                        <html>
                        <head>
                            <style>
                                body {{
                                    font-family: Arial, sans-serif;
                                    margin: 0;
                                    padding: 0;
                                    background-color: #f6f6f6;
                                }}
                                .container {{
                                    width: 100%;
                                    max-width: 700px;
                                    margin: 0 auto;
                                    background-color: #ffffff;
                                    padding: 20px;
                                    border-radius: 10px;
                                    box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
                                }}
                                .header {{
                                    background-color: #00ABB6;
                                    color: white;
                                    padding: 10px 0;
                                    text-align: center;
                                    border-top-left-radius: 10px;
                                    border-top-right-radius: 10px;
                                }}
                                .content {{
                                    margin: 20px 0;
                                }}
                                .footer {{
                                    text-align: center;
                                    color: #888888;
                                    font-size: 12px;
                                    padding: 10px 0;
                                }}
                                .btn {{
                                    display: inline-block;
                                    padding: 10px 20px;
                                    font-size: 16px;
                                    color: white !important;
                                    background-color: #00ABB6;
                                    text-decoration: none;
                                    border-radius: 5px;
                                    margin-top: 20px;
                                }}
                            </style>
                        </head>
                        <body>
                            <div class='container'>
                                <div class='header'>
                                    <h1>Welcome to UKFS</h1>
                                </div>
                                <div class='content'>
                                    <p>Dear {user.FirstName} {user.LastName},</p>
                                    <p>We are thrilled to welcome you to MultiTenantPlatform. Your company has been successfully created.</p>
                                    <a href='https://ukfsstaging.azurewebsites.net/login' class='btn'>Log In</a>
                                </div>
                                <div class='footer'>
                                    <p>If you have any questions or need assistance, feel free to contact us at support@afsgo.com.</p>
                                    <p>&copy; {DateTime.Now.Year} MultiTenantPlatform. All rights reserved.</p>
                                </div>
                            </div>
                        </body>
                        </html>
                        ";
            return body;
        }
        private string NewAdminUserEmailBody(User user, string loginUrl)
        {

            var body = $@"
                        <!DOCTYPE html>
                        <html>
                        <head>
                            <style>
                                body {{
                                    font-family: Arial, sans-serif;
                                    margin: 0;
                                    padding: 0;
                                    background-color: #f6f6f6;
                                }}
                                .container {{
                                    width: 100%;
                                    max-width: 700px;
                                    margin: 0 auto;
                                    background-color: #ffffff;
                                    padding: 20px;
                                    border-radius: 10px;
                                    box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
                                }}
                                .header {{
                                    background-color: #00ABB6;
                                    color: white;
                                    padding: 10px 0;
                                    text-align: center;
                                    border-top-left-radius: 10px;
                                    border-top-right-radius: 10px;
                                }}
                                .content {{
                                    margin: 20px 0;
                                }}
                                .footer {{
                                    text-align: center;
                                    color: #888888;
                                    font-size: 12px;
                                    padding: 10px 0;
                                }}
                                .btn {{
                                    display: inline-block;
                                    padding: 10px 20px;
                                    font-size: 16px;
                                    color: white !important;
                                    background-color: #00ABB6;
                                    text-decoration: none;
                                    border-radius: 5px;
                                    margin-top: 20px;
                                }}
                            </style>
                        </head>
                        <body>
                            <div class='container'>
                                <div class='header'>
                                    <h1>Welcome to {user.Company.Name}</h1>
                                </div>
                                <div class='content'>
                                    <p>Dear {user.FirstName} {user.LastName},</p>
                                    <p>We are thrilled to welcome you to {user.Company.Name}. Your account has been successfully created.</p>
                                    <p><strong>Your temporary password is:</strong> <span style='color: #00ABB6;'>{user.GeneratedPassword}</span></p>
                                    <p>Please use this password to log in to your account and make sure to change it immediately after your first login.</p>
                                    <a href='{loginUrl}' class='btn'>Log In</a>
                                </div>
                                <div class='footer'>
                                    <p>If you have any questions or need assistance, feel free to contact us at support@afsgo.com.</p>
                                    <p>&copy; {DateTime.Now.Year} MultiTenantPlatform. All rights reserved.</p>
                                </div>
                            </div>
                        </body>
                        </html>
                        ";
            return body;
        }

        private string NewEngineerUserEmailBody(User user)
        {

            var body = $@"
                        <!DOCTYPE html>
                        <html>
                        <head>
                            <style>
                                body {{
                                    font-family: Arial, sans-serif;
                                    margin: 0;
                                    padding: 0;
                                    background-color: #f6f6f6;
                                }}
                                .container {{
                                    width: 100%;
                                    max-width: 700px;
                                    margin: 0 auto;
                                    background-color: #ffffff;
                                    padding: 20px;
                                    border-radius: 10px;
                                    box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
                                }}
                                .header {{
                                    background-color: #00ABB6;
                                    color: white;
                                    padding: 10px 0;
                                    text-align: center;
                                    border-top-left-radius: 10px;
                                    border-top-right-radius: 10px;
                                }}
                                .content {{
                                    margin: 20px 0;
                                }}
                                .footer {{
                                    text-align: center;
                                    color: #888888;
                                    font-size: 12px;
                                    padding: 10px 0;
                                }}
                                .btn {{
                                    display: inline-block;
                                    padding: 10px 20px;
                                    font-size: 16px;
                                    color: white !important;
                                    background-color: #00ABB6;
                                    text-decoration: none;
                                    border-radius: 5px;
                                    margin-top: 20px;
                                }}
                            </style>
                        </head>
                        <body>
                            <div class='container'>
                                <div class='header'>
                                    <h1>Welcome to {user.Company.Name}</h1>
                                </div>
                                <div class='content'>
                                    <p>Dear {user.FirstName} {user.LastName},</p>
                                    <p>We are thrilled to welcome you to {user.Company.Name}. Your account has been successfully created.</p>
                                    <p><strong>Your temporary password is:</strong> <span style='color: #00ABB6;'>{user.GeneratedPassword}</span></p>
                                    <p>Please use this password to log in to your account and make sure to change it immediately after your first login.</p>
                                </div>
                                <div class='footer'>
                                    <p>If you have any questions or need assistance, feel free to contact us at support@afsgo.com.</p>
                                    <p>&copy; {DateTime.Now.Year} MultiTenantPlatform. All rights reserved.</p>
                                </div>
                            </div>
                        </body>
                        </html>
                        ";
            return body;
        }

        private string GenerateEmailBody(string firstName, string code, string message)
        {
            var applicationName = "UKFS";
            var supportDomain = "afsgo.com";

            return $@"
        <div class=""container"">
            <div class=""row"">
                <div class=""col-lg-4 col-md-6 col-sm-8 ml-auto mr-auto"">
                    Hi {firstName}, <br /><br />
                    {message}
                    <div class=""row"">
                        <div class=""col-md-12 ml-auto mr-auto text-center"">
                            <br />
                            <h1>{code}</h1>
                            <br />
                        </div>
                    </div>
                    If you did not request this, please ignore this email or contact {applicationName} Support to let us know.
                    <div class=""row"">
                                        <div class=""col-md-12 ml-auto mr-auto text-center"">
                                            <a href=""{"mailto:support@" + supportDomain}"" class=""action-x"" style=""margin: 0.25em 0 1em;font: 14px/1.4285714 Arial, sans-serif;text-decoration: none;padding: 8px 20px;background: #00ABB6;color: white;display:
                                                        inline-block;cursor: pointer;-webkit-border-radius: 3px;-moz-border-radius: 3px;-ms-border-radius: 3px;-o-border-radius: 3px;border-radius: 3px;"">
                                                Contact Us
                                            </a>
                                        </div>
                                    </div>
                    Sincerely,<br />
                    UKFS Team
                </div>
            </div>
        </div>";
        }


        private string sendNewUserJoinedEmailToManager(RegisterDto dto)
        {
            return $@"
                    <div style=""font-family: Arial, sans-serif; background-color: #f4f6f8; padding: 20px;"">
                      <div style=""max-width: 600px; margin: auto; background: #ffffff; border-radius: 8px; 
                                  box-shadow: 0 2px 8px rgba(0,0,0,0.1); padding: 30px;"">

                        <p style=""font-size: 16px; color: #333;"">Hi Declan,</p>

                        <p style=""font-size: 15px; color: #555;"">
                            A new user has joined the <strong>UKFS Free Trial</strong>. Here are the details:
                        </p>

                        <div style=""border-top: 1px solid #e0e0e0; margin: 20px 0;""></div>

                        <table style=""width: 100%; font-size: 15px; color: #333; line-height: 1.6;"">
                          <tr>
                            <td style=""font-weight: bold; width: 150px;"">Name:</td>
                            <td>{dto.FirstName} {dto.LastName}</td>
                          </tr>
                          <tr>
                            <td style=""font-weight: bold;"">Email:</td>
                            <td>{dto.Email}</td>
                          </tr>
                          <tr>
                            <td style=""font-weight: bold;"">Company:</td>
                            <td>{dto.CompanyName}</td>
                          </tr>
                          <tr>
                            <td style=""font-weight: bold;"">Date Joined:</td>
                            <td>{DateTime.Now.ToString("dd/MM/yyyy")}</td>
                          </tr>
                        </table>

                        <div style=""border-top: 1px solid #e0e0e0; margin: 20px 0;""></div>

                        <p style=""font-size: 15px; color: #555;"">
                            Sincerely,<br />
                            <strong>UKFS Team</strong>
                        </p>
                      </div>
                    </div>";
        }


        private string GetLoginUrl()
        {
            var origin = _httpContextAccessor.HttpContext?.Request.Headers["Origin"].ToString();

            return origin switch
            {
                "https://ukfsstaging.azurewebsites.net" =>
                    "https://ukfsstaging.azurewebsites.net/login",

                "https://ai.afsstaging.com" =>
                    "https://ai.afsstaging.com/login",

                _ => "https://ukfsstaging.azurewebsites.net/login"
            };
        }
    }
}
