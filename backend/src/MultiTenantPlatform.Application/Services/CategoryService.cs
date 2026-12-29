using AutoMapper;
using MultiTenantPlatform.Application.IServices;
using MultiTenantPlatform.Domain.Models.Entities;
using MultiTenantPlatform.Domain.Repositories;
using MultiTenantPlatform.Domain.UnitOfWork;
using MultiTenantPlatform.Shared.DTOs;

namespace MultiTenantPlatform.Application.Services
{
    public class CategoryService : Service<Category, CategoryDto>, ICategoryService
    {
        public CategoryService(IUnitOfWork unitOfWork, IGenericRepository<Category> repository, IMapper mapper) : base(unitOfWork, repository, mapper) { }
    }
}
