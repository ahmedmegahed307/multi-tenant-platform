using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Http;
using MultiTenantPlatform.Domain.Models.Entities;
using MultiTenantPlatform.Application.DTOs;

namespace MultiTenantPlatform.Application.IServices
{
    public interface ITenantService : IService<Tenant, TenantDto>
    {
        Task<bool> IsNameExist(string name);
        Task<bool> IsEmailExist(string email);
        Task UpdateLogo(int tenantId, IFormFile logo);
        Task DeleteLogo(int tenantId);


    }
}
