using AutoMapper;
using MultiTenantPlatform.Application.DTOs;
using MultiTenantPlatform.Application.IServices;
using MultiTenantPlatform.Domain.Models.Entities;
using MultiTenantPlatform.Domain.Repositories;
using MultiTenantPlatform.Domain.UnitOfWork;

namespace MultiTenantPlatform.Application.Services
{
    public class AssetModelService : Service<AssetModel, AssetModelDto>, IAssetModelService
    {
        public AssetModelService(IUnitOfWork unitOfWork, IGenericRepository<AssetModel> repository, IMapper mapper) : base(unitOfWork, repository, mapper)
        {
        }
    }
}
