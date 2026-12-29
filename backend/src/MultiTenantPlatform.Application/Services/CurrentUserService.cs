using Microsoft.AspNetCore.Http;
using MultiTenantPlatform.Application.IServices;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Security.Claims;
using System.Text;
using System.Threading.Tasks;
using MultiTenantPlatform.Shared.Entities.CurrentUser;

namespace MultiTenantPlatform.Application.Services
{
    public class CurrentUserService : ICurrentUserService
    {
        private readonly IHttpContextAccessor _httpContextAccessor;

        public CurrentUserService(IHttpContextAccessor httpContextAccessor)
        {
            _httpContextAccessor = httpContextAccessor;
        }

        public CurrentUser GetCurrentUser()
        {
            try
            {
                ClaimsPrincipal user = _httpContextAccessor.HttpContext.User;
                int userId = Convert.ToInt32(user?.FindFirst("userId")?.Value);
                int companyId = Convert.ToInt32(user?.FindFirst("companyId")?.Value);
                string? userEmail = user.FindFirst(ClaimTypes.Email)?.Value;

                return new CurrentUser
                {
                    UserId = userId,
                    CompanyId = companyId,
                    UserEmail = userEmail,
                };
            }
            catch (Exception ex)
            {
                throw new Exception("User isn't authorized", ex);
            }
        }
    }
}
