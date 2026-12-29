using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using MultiTenantPlatform.Application.DTOs;
using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Application.IServices
{
    public interface IUserService : IService<User, UserDto>
    {
        Task<IEnumerable<UserDto>> GetAllEngineers(bool isActive, int companyId);
        Task<IEnumerable<UserDto>> GetAllUsers(bool isActive, int companyId);
        Task<UserDto> GetEngineerByName(string name, int companyId);
        UserDto GetByEmail(string email, int companyId);
        Task<bool> IsExist(string email);
        Task UpdatePhoto(int userId, IFormFile photoDto);
        Task DeletePhoto(int userId);

        Task RegisterClientUserAsync(Client client);
    }
}
