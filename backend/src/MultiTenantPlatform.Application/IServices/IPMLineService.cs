using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using MultiTenantPlatform.Application.DTOs;

namespace MultiTenantPlatform.Application.IServices
{
    public interface IPMLineService
    {
        Task<List<PMLineDto>> GetAllByContractIdAsync(
            int clientContractId);

        Task<PMLineDto> GetByIdAsync(int id);

        Task<PMLineDto> AddAsync(PMLineDto dto);

        Task<PMLineDto> UpdateAsync(
            int id,
            PMLineDto dto);

        Task<List<PMVisitDto>> GetVisitsAsync(int pmLineId);

        Task<List<PMVisitDto>> RecalculateVisitsAsync(
            int pmLineId,
            DateOnly? throughDate = null);
    }
}