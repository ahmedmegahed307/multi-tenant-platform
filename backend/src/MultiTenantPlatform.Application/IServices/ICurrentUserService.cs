using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using MultiTenantPlatform.Shared.Entities.CurrentUser;

namespace MultiTenantPlatform.Application.IServices
{
    public interface ICurrentUserService
    {
        CurrentUser GetCurrentUser();

    }
}
