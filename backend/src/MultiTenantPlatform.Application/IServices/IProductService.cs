using MultiTenantPlatform.Domain.Models.Entities;
using MultiTenantPlatform.Shared.DTOs;

namespace MultiTenantPlatform.Application.IServices
{
    public interface IProductService : IService<Product, ProductDto>
    {
        Task<bool> AddProduct(ProductDto dto);
    }
}
