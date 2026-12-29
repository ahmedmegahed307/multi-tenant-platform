using MultiTenantPlatform.Application.DTOs;
using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Application.IServices
{
    public interface IProductService : IService<Product, ProductDto>
    {
        Task<bool> AddProduct(ProductDto dto);
    }
}
