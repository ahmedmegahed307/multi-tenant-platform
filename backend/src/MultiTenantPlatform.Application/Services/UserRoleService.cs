using MultiTenantPlatform.Domain.UnitOfWork;
using MultiTenantPlatform.Domain.Repositories;
using AutoMapper;
using MultiTenantPlatform.Shared.DTOs;
using MultiTenantPlatform.Application.IServices;
using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Application.Services
{
    public class UserRoleService : Service<UserRole, UserRoleDto>, IUserRoleService
    {
        public UserRoleService(IUnitOfWork unitOfWork, IGenericRepository<UserRole> repository, IMapper mapper) : base(unitOfWork, repository, mapper)
        {
        }
    }
}
