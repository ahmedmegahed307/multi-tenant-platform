using AutoMapper;
using MultiTenantPlatform.Application.DTOs;
using MultiTenantPlatform.Application.IServices;
using MultiTenantPlatform.Domain.Models.Entities;
using MultiTenantPlatform.Domain.Repositories;
using MultiTenantPlatform.Domain.UnitOfWork;

namespace MultiTenantPlatform.Application.Services
{
    public class AssetManufacturerService : Service<AssetManufacturer, AssetManufacturerDto>, IAssetManufacturerService
    {
        public AssetManufacturerService(IUnitOfWork unitOfWork, IGenericRepository<AssetManufacturer> repository, IMapper mapper) : base(unitOfWork, repository, mapper)
        {
        }
    }
}
