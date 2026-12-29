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
            int companyId,
            bool tracking = false);

        Task<PMGenerationRunItem?> GetItemAsync(
            int runId,
            int itemId,
            int companyId);

        Task<List<PMGenerationRun>> GetHistoryAsync(
            int companyId,
            int? year = null,
            int? month = null);
    }
}