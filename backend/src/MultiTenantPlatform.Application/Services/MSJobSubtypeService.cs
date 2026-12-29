using AutoMapper;
using MultiTenantPlatform.Application.DTOs;
using MultiTenantPlatform.Application.IServices;
using MultiTenantPlatform.Domain.Models.Entities;
using MultiTenantPlatform.Domain.Repositories;
using MultiTenantPlatform.Domain.UnitOfWork;

namespace MultiTenantPlatform.Application.Services
{
    public class MSJobSubtypeService : Service<MSJobSubType, MSJobSubTypeDto>, IMSJobSubtypeService
    {
        private readonly IUnitOfWork _unitOfWork;

        public MSJobSubtypeService(IUnitOfWork unitOfWork, IGenericRepository<MSJobSubType> repository, IMapper mapper)
            : base(unitOfWork, repository, mapper)
        {
            _unitOfWork = unitOfWork;
        }

        public async Task AddAsync(MaintenanceSheetDto msCreateDto, int maintenanceSheetId)
        {
            var msJobSubTypes = msCreateDto.JobSubTypesId.Select(jobSubTypeId => new MSJobSubType
            {
                MaintenanceSheetId = maintenanceSheetId,
                JobSubTypeId = jobSubTypeId,
                CreatedByUserId = msCreateDto.CreatedByUserId
            });

            foreach (var msJobSubType in msJobSubTypes)
            {
                await _unitOfWork.MSJobSubTypeRepository.AddAsync(msJobSubType);
            }
        }

        public async Task UpdateAsync(MaintenanceSheet existingMS, IEnumerable<int> newJobSubTypeIds)
        {
            var existingJobSubTypes = existingMS.MSJobSubTypes.ToList();

            // Remove Job Subtypes
            foreach (var existingJobSubType in existingJobSubTypes)
            {
                if (!newJobSubTypeIds.Contains(existingJobSubType.JobSubTypeId))
                {
                     _unitOfWork.MSJobSubTypeRepository.Remove(existingJobSubType);
                }
            }

            // Add new Job Subtypes
            foreach (var jobSubTypeId in newJobSubTypeIds)
            {
                if (!existingJobSubTypes.Any(j => j.JobSubTypeId == jobSubTypeId))
                {
                    var msJobSubType = new MSJobSubType
                    {
                        MaintenanceSheetId = existingMS.Id,
                        JobSubTypeId = jobSubTypeId,
                    };
                    await _unitOfWork.MSJobSubTypeRepository.AddAsync(msJobSubType);
                }
            }
            await _unitOfWork.CommitAsync();
        }

        public async Task<List<MaintenanceSheet>> GetMSsByJobSubtypeId(int jobSubtypeId)
        {
            var msJobSubTypes = await _unitOfWork.MSJobSubTypeRepository.WhereIncluding(
                x => x.JobSubTypeId == jobSubtypeId && x.IsDeleted == false && x.IsActive == true,
                x => x.MaintenanceSheet
            );

            return msJobSubTypes.Select(m => m.MaintenanceSheet).ToList();
        }
    }
}
