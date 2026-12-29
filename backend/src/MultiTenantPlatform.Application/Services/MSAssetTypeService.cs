using AutoMapper;
using MultiTenantPlatform.Application.DTOs;
using MultiTenantPlatform.Application.IServices;
using MultiTenantPlatform.Domain.Models.Entities;
using MultiTenantPlatform.Domain.Repositories;
using MultiTenantPlatform.Domain.UnitOfWork;

namespace MultiTenantPlatform.Application.Services
{
    public class MSAssetTypeService : Service<MSAssetType, MSAssetTypeDto>, IMSAssetTypeService
    {
        private readonly IUnitOfWork _unitOfWork;
        public MSAssetTypeService(IUnitOfWork unitOfWork, IGenericRepository<MSAssetType> repository, IMapper mapper) : base(unitOfWork, repository, mapper)
        {
            _unitOfWork = unitOfWork;
        }
        public async Task<List<MaintenanceSheet>> GetMSsByAssetTypeId(int assetTypeId)
        {
            var msAssetTypes = await _unitOfWork.MSAssetTypeRepository.WhereIncluding(
                x => x.AssetTypeId == assetTypeId
                && !x.IsDeleted
                && x.IsActive
                && x.AssetType.IsMSIncluded,
                x => x.MaintenanceSheet);

            List<MaintenanceSheet> result = new List<MaintenanceSheet>();

            foreach (var m in msAssetTypes)
            {
                result.Add(m.MaintenanceSheet);
            }

            return result;
        }

    }
}
