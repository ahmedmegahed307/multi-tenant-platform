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
            int companyId);

        Task<PMLine?> GetLineAsync(
            int id,
            int companyId);

        Task<List<PMLineAsset>> GetAssetLinksAsync(
            int pmLineId,
            int companyId);

        Task<int> GetLastExternalIdAsync(
            int clientContractId,
            int companyId);

        Task<List<int>> GetPlanningLineIdsAsync(
    int companyId,
    DateOnly throughDate);
    }
}