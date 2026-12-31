using MultiTenantPlatform.Domain.Models.Entities;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace MultiTenantPlatform.Domain.Repositories
{
    public interface IClientContractRepository
        : IGenericRepository<ClientContract>
    {
        Task<List<ClientContract>> GetContractsAsync(
            int tenantId,
            int? clientId = null,
            bool? isActive = null);

        Task<ClientContract?> GetContractAsync(
            int id,
            int tenantId);

        Task<bool> ContractRefExistsAsync(
            int tenantId,
            string contractRef,
            int? excludeContractId = null);

        Task<bool> HasPMLinesAsync(
    int clientContractId,
    int tenantId);
    }
}