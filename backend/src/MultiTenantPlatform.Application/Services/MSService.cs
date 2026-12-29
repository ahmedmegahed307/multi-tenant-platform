using AutoMapper;
using MultiTenantPlatform.Application.DTOs;
using MultiTenantPlatform.Application.IServices;
using MultiTenantPlatform.Domain.Models.Entities;
using MultiTenantPlatform.Domain.Repositories;
using MultiTenantPlatform.Domain.UnitOfWork;

namespace MultiTenantPlatform.Application.Services
{
    public class MSService : Service<MaintenanceSheet, MaintenanceSheetDto>, IMSService
    {
        private readonly IUnitOfWork _unitOfWork;
        private readonly IMapper _mapper;
        private readonly IMSFieldService _msFieldService;
        private readonly IMSJobSubtypeService _msJobSubtypeService;

        public MSService(IUnitOfWork unitOfWork,
                         IGenericRepository<MaintenanceSheet> repository,
                         IMapper mapper,
                         IMSFieldService msFieldService,
                         IMSJobSubtypeService msJobSubtypeService)
            : base(unitOfWork, repository, mapper)
        {
            _unitOfWork = unitOfWork ?? throw new ArgumentNullException(nameof(unitOfWork), "UnitOfWork cannot be null.");
            _mapper = mapper ?? throw new ArgumentNullException(nameof(mapper), "Mapper cannot be null.");
            _msFieldService = msFieldService ?? throw new ArgumentNullException(nameof(msFieldService), "MSFieldService cannot be null.");
            _msJobSubtypeService = msJobSubtypeService ?? throw new ArgumentNullException(nameof(msJobSubtypeService), "MSJobSubtypeService cannot be null.");
        }

        public async Task<MaintenanceSheetDto> AddMaintenanceSheetAsync(MaintenanceSheetDto msCreateDto)
        {
            if (msCreateDto == null)
                throw new ArgumentNullException(nameof(msCreateDto), "MaintenanceSheetDto cannot be null.");

            try
            {
                var createdMS = await CreateMaintenanceSheetAsync(msCreateDto);
                if(msCreateDto?.JobSubTypesId != null)
                {
                    await _msJobSubtypeService.AddAsync(msCreateDto, createdMS.Id);
                }
             //   await _msFieldService.CreateMSTitleField(createdMS);

                return _mapper.Map<MaintenanceSheetDto>(createdMS);
            }
            catch (Exception ex)
            {
                throw new InvalidOperationException("An error occurred while adding a maintenance sheet.", ex);
            }
        }

        public async Task UpdateMaintenanceSheetAsync(int id, MaintenanceSheetDto msUpdateDto)
        {
            if (msUpdateDto == null)
                throw new ArgumentNullException(nameof(msUpdateDto), "MaintenanceSheetDto cannot be null.");

            if (id <= 0)
                throw new ArgumentOutOfRangeException(nameof(id), "ID must be greater than 0.");

            try
            {
                var ms = await _unitOfWork.MSRepository.GetByIdAsync(id,"MSJobSubTypes");
                if (ms == null)
                    throw new KeyNotFoundException($"MaintenanceSheet with ID {id} not found.");

                if (ms.Name != msUpdateDto.Name)
                {
                    await _msFieldService.UpdateMSTitleField(_mapper.Map<MaintenanceSheet>(msUpdateDto));
                }

                // Fetch all inactive MSJobSubtype records that match the MSId and the subtype in the DTO
                var inactiveMsJobSubtypes = _unitOfWork.MSJobSubTypeRepository
                    .Where(m => m.MaintenanceSheetId == msUpdateDto.Id && msUpdateDto.JobSubTypesId!.Contains(m.JobSubTypeId) && m.IsDeleted)
                    .Result;

                if (inactiveMsJobSubtypes.Any())
                {
                    // Restore all inactive MsJobSubtypes found
                    foreach (var msSubtpyes in inactiveMsJobSubtypes)
                    {
                        _unitOfWork.MSJobSubTypeRepository.Restore(msSubtpyes);
                    }
                    await _unitOfWork.CommitAsync();
                }
                else
                {
                    await Update(msUpdateDto.Id, msUpdateDto);

                    if (msUpdateDto?.JobSubTypesId != null)
                    {
                        await _msJobSubtypeService.UpdateAsync(ms, msUpdateDto.JobSubTypesId);
                    }
                }
               
            }
            catch (Exception ex)
            {

                throw new InvalidOperationException("An error occurred while updating the maintenance sheet.", ex);
            }
        }

        private async Task<MaintenanceSheet> CreateMaintenanceSheetAsync(MaintenanceSheetDto msCreateDto)
        {
            if (msCreateDto == null)
                throw new ArgumentNullException(nameof(msCreateDto), "MaintenanceSheetDto cannot be null.");

            try
            {
                var ms = await _unitOfWork.MSRepository.AddAsync(_mapper.Map<MaintenanceSheet>(msCreateDto));
                await _unitOfWork.CommitAsync();
                return ms;
            }
            catch (Exception ex)
            {

                throw new InvalidOperationException("An error occurred while creating a maintenance sheet.", ex);
            }
        }
    }
}
