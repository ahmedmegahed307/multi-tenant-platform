using System.Collections.Generic;
using System.Threading.Tasks;
using MultiTenantPlatform.Application.DTOs;

namespace MultiTenantPlatform.Application.IServices
{
    public interface IClientContractService
    {
        Task<List<ClientContractDto>> GetAllAsync(
            int? clientId = null,
            bool? isActive = null);

        Task<ClientContractDto> GetByIdAsync(int id);

        Task<ClientContractDto> AddAsync(
            ClientContractDto dto);

        Task<ClientContractDto> UpdateAsync(
            int id,
            ClientContractDto dto);

        Task<ClientContractDto> UpdateStatusAsync(
            int id,
            bool isActive);

        Task RemoveAsync(int id);
    }
}