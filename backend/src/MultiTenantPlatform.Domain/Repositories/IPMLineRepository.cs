using MultiTenantPlatform.Domain.Models.Entities;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace MultiTenantPlatform.Domain.Repositories
{
    public interface IPMLineRepository
        : IGenericRepository<PMLine>
    {
        Task<List<PMLine>> GetLinesByContractIdAsync(
            int clientContractId,
            int tenantId);

        Task<PMLine?> GetLineAsync(
            int id,
            int tenantId);

        Task<List<PMLineAsset>> GetAssetLinksAsync(
            int pmLineId,
            int tenantId);

        Task<int> GetLastExternalIdAsync(
            int clientContractId,
            int tenantId);

        Task<List<int>> GetPlanningLineIdsAsync(
    int tenantId,
    DateOnly throughDate);
    }
}