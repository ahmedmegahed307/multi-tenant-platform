using AutoMapper;
using MultiTenantPlatform.Application.DTOs;
using MultiTenantPlatform.Application.IServices;
using MultiTenantPlatform.Domain.Models;
using MultiTenantPlatform.Domain.Models.Entities;
using MultiTenantPlatform.Domain.Repositories;
using MultiTenantPlatform.Domain.UnitOfWork;

namespace MultiTenantPlatform.Application.Services
{
    public class AssetTypeService : Service<AssetType, AssetTypeDto>, IAssetTypeService
    {
        private readonly IUnitOfWork _unitOfWork;
        private readonly IMapper _mapper;
        private readonly IMSAssetTypeService _msAssetTypeService;

        public AssetTypeService(IUnitOfWork unitOfWork,
                                IGenericRepository<AssetType> repository,
                                IMapper mapper,
                                IMSAssetTypeService msAssetTypeService)
            : base(unitOfWork, repository, mapper)
        {
            _unitOfWork = unitOfWork;
            _mapper = mapper;
            _msAssetTypeService = msAssetTypeService;
        }

        public async Task AddAssetTypeAsync(AssetTypeDto dto)
        {
            if (dto == null)
            {
                throw new ArgumentNullException(nameof(dto));
            }

            var createdAssetType = await AddAsync(dto);

            if (createdAssetType == null)
            {
                throw new InvalidOperationException("Failed to create AssetType.");
            }

            await AddRelatedMaintenanceSheets(dto, createdAssetType.Id);
        }

        public async Task UpdateAsync(AssetTypeDto dto)
        {
            var assetType = await _unitOfWork.AssetTypeRepository.GetByIdAsync(dto.Id, "MSAssetTypes");

            if (assetType == null)
            {
                throw new Exception("Asset Type not found");
            }

            // Fetch all inactive MSAssetType records that match the AssetTypeId and the MaintenanceSheetIds in the DTO
            var inactiveMsAssetTypes =  _unitOfWork.MSAssetTypeRepository
                .Where(m => m.AssetTypeId == dto.Id
                && dto.MaintenanceSheetsId != null
                && dto.MaintenanceSheetsId.Contains(m.MaintenanceSheetId)
                && m.IsDeleted)
                .Result;

            if (inactiveMsAssetTypes?.Any() == true)
            {
                // Restore all inactive MSAssetTypes found
                foreach (var msAssetType in inactiveMsAssetTypes)
                {
                    _unitOfWork.MSAssetTypeRepository.Restore(msAssetType);
                }
                await _unitOfWork.CommitAsync();
            }
            else
            {
                await Update(dto.Id, dto);

                if (dto?.MaintenanceSheetsId != null)
                {
                    await UpdateRelatedMaintenanceSheets(assetType, dto.MaintenanceSheetsId);
                }
            }
        }

        private async Task UpdateRelatedMaintenanceSheets(AssetType existingAssetTypeDB, IEnumerable<int> newMaintenanceSheetIds)
        {
            var existingMSAssetTypes = existingAssetTypeDB.MSAssetTypes.ToList();

            // Remove unselected Maintenance Sheets
            foreach (var msAssetType in existingMSAssetTypes)
            {
                if (!newMaintenanceSheetIds.Contains(msAssetType.MaintenanceSheetId))
                {
                    _msAssetTypeService.Remove(_mapper.Map<MSAssetTypeDto>(msAssetType));
                }
            }

            // Add new Maintenance Sheets
            foreach (var msId in newMaintenanceSheetIds)
            {
                if (!existingMSAssetTypes.Any(j => j.MaintenanceSheetId == msId))
                {
                    var msAssetType = new MSAssetType
                    {
                        MaintenanceSheetId = msId,
                        AssetTypeId = existingAssetTypeDB.Id,
                    };

                    await _msAssetTypeService.AddAsync(_mapper.Map<MSAssetTypeDto>(msAssetType));
                }
            }

            await _unitOfWork.CommitAsync();
        }


        private async Task AddRelatedMaintenanceSheets(AssetTypeDto dto, int assetTypeId)
        {
            if (dto?.MaintenanceSheetsId == null) return;

            var msAssetTypes = dto.MaintenanceSheetsId.Select(item => new MSAssetType
            {
                MaintenanceSheetId = item,
                AssetTypeId = assetTypeId,
                CreatedByUserId = dto.CreatedByUserId
            });

            foreach (var msAssetType in msAssetTypes)
            {
                await _msAssetTypeService.AddAsync(_mapper.Map<MSAssetTypeDto>(msAssetType));
            }
        }
    }
}
