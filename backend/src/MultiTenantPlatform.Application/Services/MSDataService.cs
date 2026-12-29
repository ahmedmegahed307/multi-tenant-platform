using AutoMapper;
using MultiTenantPlatform.Domain.Repositories;
using MultiTenantPlatform.Domain.UnitOfWork;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using MultiTenantPlatform.Application.IServices;
using MultiTenantPlatform.Domain.Models.Entities;
using MultiTenantPlatform.Application.DTOs;

namespace MultiTenantPlatform.Application.Services
{
    public class MSDataService : Service<MSData, MSDataDto>, IMSDataService
    {
        private readonly IUnitOfWork _unitOfWork;
        private readonly IMapper _mapper;

        public MSDataService(IUnitOfWork unitOfWork, IGenericRepository<MSData> repository, IMapper mapper)
            : base(unitOfWork, repository, mapper)
        {
            _unitOfWork = unitOfWork;
            _mapper = mapper;
        }

        public async Task<bool> BatchCreateMSData(IEnumerable<MSDataDto> dto)
        {
            // Validate the DTOs
            if (dto == null || !dto.Any())
                throw new ArgumentException("The DTO collection cannot be null or empty.");

            var msDataList = _mapper.Map<IEnumerable<MSData>>(dto);

            // Ensure each MSData object has valid JobMSId
            foreach (var msData in msDataList)
            {
                if (msData.JobMSId <= 0)
                    throw new ArgumentException($"Invalid JobMSId: {msData.JobMSId}");

                // Validate other fields as needed
                if (string.IsNullOrEmpty(msData.DataValue))
                    throw new ArgumentException($"DataValue cannot be null or empty for MSData with ID: {msData.Id}");
            }

            foreach (var msData in msDataList)
            {
                await _unitOfWork.MSDataRepository.AddAsync(msData);
            }

            await _unitOfWork.CommitAsync();

            int jobMSId = msDataList.First().JobMSId;
            if (await AreAllRequiredFieldsFilled(jobMSId))
            {
                var jobMS = await _unitOfWork.JobMSRepsitory.GetByIdAsync(jobMSId);
                jobMS.IsCompleted = true;
                _unitOfWork.JobMSRepsitory.Update(jobMS);
                await _unitOfWork.CommitAsync();
            }

            return true;
        }

        public async Task<bool> BatchUpdateMSData(IEnumerable<MSDataDto> dto)
        {
            if (dto == null || !dto.Any())
                throw new ArgumentException("The DTO collection cannot be null or empty.");

            var msDataList = _mapper.Map<IEnumerable<MSData>>(dto);

            foreach (var msData in msDataList)
            {
                if (msData.JobMSId <= 0)
                    throw new ArgumentException($"Invalid JobMSId: {msData.JobMSId}");

                // Validate other fields as needed
                if (string.IsNullOrEmpty(msData.DataValue))
                    throw new ArgumentException($"DataValue cannot be null or empty for MSData with ID: {msData.Id}");
            }

            foreach (var msData in msDataList)
            {
                _unitOfWork.MSDataRepository.Update(msData);
            }

            await _unitOfWork.CommitAsync();

            int jobMSId = msDataList.First().JobMSId;

            if (await AreAllRequiredFieldsFilled(jobMSId))
            {
                var jobMS = await _unitOfWork.JobMSRepsitory.GetByIdAsync(jobMSId);
                jobMS.IsCompleted = true;
                _unitOfWork.JobMSRepsitory.Update(jobMS);
                await _unitOfWork.CommitAsync();
            }

            return true;
        }

        private async Task<bool> AreAllRequiredFieldsFilled(int jobMSId)
        {
            var jobMS = await _unitOfWork.JobMSRepsitory.GetByIdAsync(jobMSId, includeProperties: "MaintenanceSheet");

            if (jobMS == null)
                return false;

            var requiredFields = await _unitOfWork.MSFieldRepository
                .Where(f => f.MaintenanceSheetId == jobMS.MaintenanceSheetId && f.IsRequired && f.IsActive);

            var msDataList = await _unitOfWork.MSDataRepository
                .Where(data => data.JobMSId == jobMSId);

            foreach (var field in requiredFields)
            {
                bool fieldIsFilled = msDataList.Any(data => data.MSFieldId == field.Id && !string.IsNullOrEmpty(data.DataValue));
                if (!fieldIsFilled)
                    return false;
            }

            return true;
        }
    }
}
