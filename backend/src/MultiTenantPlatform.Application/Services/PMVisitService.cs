using AutoMapper;
using MultiTenantPlatform.Application.IServices;
using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using MultiTenantPlatform.Domain.UnitOfWork;
using MultiTenantPlatform.Domain.Models.Entities;
using MultiTenantPlatform.Application.DTOs;

namespace MultiTenantPlatform.Application.Services
{
    public class PMVisitService : IPMVisitService
    {
        private readonly IUnitOfWork _unitOfWork;
        private readonly IMapper _mapper;
        private readonly ICurrentUserService _currentUserService;

        public PMVisitService(
            IUnitOfWork unitOfWork,
            IMapper mapper,
            ICurrentUserService currentUserService)
        {
            _unitOfWork = unitOfWork;
            _mapper = mapper;
            _currentUserService = currentUserService;
        }

        public async Task<PMVisitDto> GetByIdAsync(int id)
        {
            var companyId = GetCompanyId();

            var visit = await GetVisitOrThrowAsync(id, companyId);

            return _mapper.Map<PMVisitDto>(visit);
        }

        public async Task<PMVisitDto> UpdateAsync(
            int id,
            PMVisitDto dto)
        {
            var companyId = GetCompanyId();

            if (dto == null)
            {
                throw new ArgumentException(
                    "Visit information is required.");
            }

            if (dto.PlannedDate == default)
            {
                throw new ArgumentException(
                    "Planned date is required.");
            }

            if (dto.EstimatedDuration <= 0)
            {
                throw new ArgumentException(
                    "Estimated duration must be greater than zero.");
            }

            await _unitOfWork.ExecutePPMTransactionAsync(
                async () =>
                {
                    var visit = await GetVisitOrThrowAsync(
                        id, companyId);

                    if (PMVisitPlanner.IsGenerated(visit))
                    {
                        throw new InvalidOperationException(
                            "A generated visit cannot be updated.");
                    }

                    var line = visit.PMLine;
                    var contract = line.ClientContract;

                    if (line.IsDeleted || contract.IsDeleted)
                    {
                        throw new InvalidOperationException(
                            "The maintenance line or contract has been deleted.");
                    }

                    if (!PMVisitPlanner.IsWithinContract(
                            dto.PlannedDate, contract))
                    {
                        throw new ArgumentException(
                            "The planned date must be within the contract dates.");
                    }

                    // Only these properties can be updated.
                    visit.PlannedDate = dto.PlannedDate;
                    visit.EstimatedDuration = dto.EstimatedDuration;

                    // Restore a visit suppressed by contract dates
                    // when it is moved to a valid date.
                    visit.IsActive = true;

                    return visit.Id;
                });

            return await GetByIdAsync(id);
        }

        private async Task<PMVisit> GetVisitOrThrowAsync(
            int id,
            int companyId)
        {
            var visit = await _unitOfWork.PMVisitRepository
                .GetVisitAsync(id, companyId);

            if (visit == null)
            {
                throw new KeyNotFoundException(
                    "Planned visit not found.");
            }

            if (visit.PMLine == null ||
                visit.PMLine.CompanyId != companyId ||
                visit.PMLine.ClientContract == null ||
                visit.PMLine.ClientContract.CompanyId != companyId)
            {
                throw new InvalidOperationException(
                    "Invalid planned visit relationship.");
            }

            return visit;
        }

        private int GetCompanyId()
        {
            var currentUser =
                _currentUserService.GetCurrentUser();

            if (currentUser == null ||
                !currentUser.CompanyId.HasValue ||
                currentUser.CompanyId.Value <= 0)
            {
                throw new UnauthorizedAccessException(
                    "Current user is not associated with a company.");
            }

            return currentUser.CompanyId.Value;
        }
    }
}