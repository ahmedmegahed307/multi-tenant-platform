using MultiTenantPlatform.Domain.Models.Entities;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace MultiTenantPlatform.Domain.Repositories
{
    public interface IPMGenerationRunRepository
        : IGenericRepository<PMGenerationRun>
    {
        Task<PMGenerationRun?> GetRunAsync(
            int id,
            int tenantId,
            bool tracking = false);

        Task<PMGenerationRunItem?> GetItemAsync(
            int runId,
            int itemId,
            int tenantId);

        Task<List<PMGenerationRun>> GetHistoryAsync(
            int tenantId,
            int? year = null,
            int? month = null);
    }
}