using AutoMapper;
using MultiTenantPlatform.Domain.Repositories;
using MultiTenantPlatform.Domain.UnitOfWork;
using System;
using System.Linq;
using System.Threading.Tasks;
using MultiTenantPlatform.Application.IServices;
using MultiTenantPlatform.Domain.Models.Entities;
using MultiTenantPlatform.Application.DTOs;

namespace MultiTenantPlatform.Application.Services
{
    public class MSFieldService : Service<MSField, MSFieldDto>, IMSFieldService
    {
        private readonly IUnitOfWork _unitOfWork;
        private readonly IMapper _mapper;

        public MSFieldService(IUnitOfWork unitOfWork, IGenericRepository<MSField> repository, IMapper mapper)
            : base(unitOfWork, repository, mapper)
        {
            _unitOfWork = unitOfWork;
            _mapper = mapper;
        }

        public async Task<MSField> CreateMSTitleField(MaintenanceSheet maintenanceSheet)
        {
            // Validate MaintenanceSheet
            if (maintenanceSheet == null)
                throw new ArgumentNullException(nameof(maintenanceSheet), "MaintenanceSheet cannot be null.");

            if (maintenanceSheet.Id <= 0)
                throw new ArgumentException("Invalid MaintenanceSheet Id.", nameof(maintenanceSheet.Id));

            var msFieldType = _unitOfWork.MSFieldTypeRepository.FindWhere(t => t.Code == 'N').FirstOrDefault();
            if (msFieldType == null)
                throw new InvalidOperationException("MSFieldType with code 'N' not found.");

            var msField = new MSField
            {
                CreatedAt = DateTimeOffset.Now,
                CreatedByUserId = maintenanceSheet.CreatedByUserId,
                IsActive = true,
                IsDeleted = false,
                LastModifiedOn = DateTime.Now,
                MaintenanceSheetId = maintenanceSheet.Id,
                IsRequired = false,
                Name = maintenanceSheet.Name,
                Order = -1,
                MSFieldTypeId = msFieldType.Id,
                ShowComment = false,
                ShowIfEmpty = false,
            };

            await _unitOfWork.MSFieldRepository.AddAsync(msField);
            await _unitOfWork.CommitAsync();

            return msField;
        }

        public async Task<MSField> UpdateMSTitleField(MaintenanceSheet maintenanceSheet)
        {
            if (maintenanceSheet == null)
                throw new ArgumentNullException(nameof(maintenanceSheet), "MaintenanceSheet cannot be null.");

            if (maintenanceSheet.Id <= 0)
                throw new ArgumentException("Invalid MaintenanceSheet Id.", nameof(maintenanceSheet.Id));

            var existingMSField = _unitOfWork.MSFieldRepository.FindWhere(t => t.MSFieldType.Code == 'N').OrderBy(x => x.Id).LastOrDefault();
            if (existingMSField != null)
            {
                existingMSField.IsActive = false;
                _unitOfWork.MSFieldRepository.Update(existingMSField);
            }

            var msFieldType = _unitOfWork.MSFieldTypeRepository.FindWhere(t => t.Code == 'N').FirstOrDefault();
            if (msFieldType == null)
                throw new InvalidOperationException("MSFieldType with code 'N' not found.");

            var msField = new MSField
            {
                CreatedAt = DateTimeOffset.Now,
                CreatedByUserId = maintenanceSheet.CreatedByUserId,
                IsActive = true,
                IsDeleted = false,
                LastModifiedOn = DateTime.Now,
                MaintenanceSheetId = maintenanceSheet.Id,
                IsRequired = false,
                Name = maintenanceSheet.Name,
                Order = -1,
                MSFieldTypeId = msFieldType.Id,
                ShowComment = false,
                ShowIfEmpty = false,
                PreviousId = existingMSField?.Id
            };

            await _unitOfWork.MSFieldRepository.AddAsync(msField);
            await _unitOfWork.CommitAsync();

            return msField;
        }

        public async Task Update(int id, MSFieldDto dto)
        {
            if (dto == null)
                throw new ArgumentNullException(nameof(dto), "MSFieldDto cannot be null.");

            if (id <= 0)
                throw new ArgumentException("Invalid MSField Id.", nameof(id));

            var existingMSField = await _unitOfWork.MSFieldRepository.GetByIdAsync(id);
            if (existingMSField == null)
                throw new KeyNotFoundException($"MSField with Id {id} not found.");

            existingMSField.IsActive = false;
            _unitOfWork.MSFieldRepository.Update(existingMSField);

            dto.PreviousId = existingMSField.Id;
            dto.Id = 0; // Reset Id for the new MSField

            var newMSField = _mapper.Map<MSField>(dto);
            newMSField.Order = existingMSField.Order; // Preserve the order
            await _unitOfWork.MSFieldRepository.AddAsync(newMSField);
            await _unitOfWork.CommitAsync();
        }

        public async Task Reorder(ReorderMSFieldDto dto)
        {
            if (dto == null)
                throw new ArgumentNullException(nameof(dto));

            if (dto.FieldId <= 0)
                throw new ArgumentException("Invalid Field Id.");

            if (dto.MaintenanceSheetId <= 0)
                throw new ArgumentException("Invalid Maintenance Sheet Id.");

            var fields = await _unitOfWork.MSFieldRepository.Where(
                x => x.MaintenanceSheetId == dto.MaintenanceSheetId &&
                     x.IsActive
            );

            var orderedFields = fields
                .OrderBy(x => x.Order)
                .ThenBy(x => x.Id)
                .ToList();

            var fieldToMove = orderedFields
                .FirstOrDefault(x => x.Id == dto.FieldId);

            if (fieldToMove == null)
                throw new KeyNotFoundException(
                    $"MSField with Id {dto.FieldId} not found."
                );

            if (orderedFields.Count == 0)
                return;

            // Make sure current orders are normalized first.
            for (var i = 0; i < orderedFields.Count; i++)
            {
                orderedFields[i].Order = i + 1;
            }

            var oldIndex = orderedFields.FindIndex(
                x => x.Id == dto.FieldId
            );

            // Clamp requested order between 1 and number of fields.
            var newOrder = Math.Clamp(
                dto.NewOrder,
                1,
                orderedFields.Count
            );

            var newIndex = newOrder - 1;

            // Nothing changed
            if (oldIndex == newIndex)
            {
                await _unitOfWork.CommitAsync();
                return;
            }

            // Remove from old position
            orderedFields.RemoveAt(oldIndex);

            // Insert into new position
            orderedFields.Insert(newIndex, fieldToMove);

            // Re-number everything
            for (var i = 0; i < orderedFields.Count; i++)
            {
                orderedFields[i].Order = i + 1;

                _unitOfWork.MSFieldRepository.Update(
                    orderedFields[i]
                );
            }

            await _unitOfWork.CommitAsync();
        }
    }
}
