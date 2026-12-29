using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using MultiTenantPlatform.Shared.DTOs;
using Microsoft.AspNetCore.Http;
using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Application.IServices
{
    public interface ICompanyService : IService<Company, CompanyDto>
    {
        Task<bool> IsNameExist(string name);
        Task<bool> IsEmailExist(string email);
        Task UpdateLogo(int companyId, IFormFile logo);
        Task DeleteLogo(int companyId);


    }
}
