using AutoMapper;
using MultiTenantPlatform.Application.IServices;
using MultiTenantPlatform.Domain.Models.Entities;
using MultiTenantPlatform.Domain.Repositories;
using MultiTenantPlatform.Domain.UnitOfWork;
using MultiTenantPlatform.Shared.DTOs;
using MultiTenantPlatform.Shared.Enums;

namespace MultiTenantPlatform.Application.Services
{
    public class ProductService : Service<Product, ProductDto>, IProductService
    {
        private readonly IUnitOfWork _unitOfWork;
        private readonly IMapper _mapper;

        public ProductService(IUnitOfWork unitOfWork, IGenericRepository<Product> repository, IMapper mapper)
            : base(unitOfWork, repository, mapper)
        {
            _unitOfWork = unitOfWork;
            _mapper = mapper;
        }

        public async Task<bool> AddProduct(ProductDto productDto)
        {
            ValidateProductDto(productDto);

            var product = _mapper.Map<Product>(productDto);
            await _unitOfWork.ProductRepository.AddAsync(product);

            await _unitOfWork.CommitAsync();

            return true;
        }

   
        private void ValidateProductDto(ProductDto productDto)
        {
            if (productDto == null)
            {
                throw new ArgumentNullException(nameof(productDto), "ProductDto cannot be null.");
            }

            if (productDto.Quantity < 0)
            {
                throw new ArgumentException("Quantity cannot be negative.", nameof(productDto.Quantity));
            }

            if (string.IsNullOrWhiteSpace(productDto.Name))
            {
                throw new ArgumentException("Product name cannot be empty.", nameof(productDto.Name));
            }

        }
    }
}
