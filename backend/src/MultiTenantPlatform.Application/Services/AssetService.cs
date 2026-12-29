using AutoMapper;
using MultiTenantPlatform.Application.DTOs;
using MultiTenantPlatform.Application.IServices;
using MultiTenantPlatform.Domain.Models.Entities;
using MultiTenantPlatform.Domain.Repositories;
using MultiTenantPlatform.Domain.UnitOfWork;

namespace MultiTenantPlatform.Application.Services
{
    public class AssetService : Service<Asset, AssetDto>, IAssetService
    {
        private readonly IUnitOfWork _unitOfWork;
        private readonly IMapper _mapper;

        public AssetService(IUnitOfWork unitOfWork, IGenericRepository<Asset> repository, IMapper mapper)
            : base(unitOfWork, repository, mapper)
        {
            _unitOfWork = unitOfWork;
            _mapper = mapper;
        }

        public async Task<IEnumerable<AssetDto>> GetAllByClientId(int clientId, int companyId)
        {
            var assets = await _unitOfWork.AssetRepository.GetAllByClientId(clientId, companyId);

            return _mapper.Map<IEnumerable<AssetDto>>(assets);
        }

        
    }
}
