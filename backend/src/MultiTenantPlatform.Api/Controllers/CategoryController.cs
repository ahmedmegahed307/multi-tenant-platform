using AutoMapper;
using MultiTenantPlatform.Application.DTOs;
using MultiTenantPlatform.Application.IServices;
using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.API.Controllers
{
    public class CategoryController : BaseController<Category, CategoryDto>
    {
        public CategoryController(ICategoryService categoryService, IMapper mapper, IResponseService responseService)
            : base(categoryService, responseService)
        {
          
        }
    }
}
