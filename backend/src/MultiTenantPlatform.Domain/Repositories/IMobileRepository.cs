using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Domain.Repositories
{
    public interface IMobileRepository
    {
        Task<IEnumerable<Job>> GetAllJobsByEngineerIdAsync(int engineerId);
        Task<Job> GetJobByIdAsync(int jobId, int engineerId);
        Task<List<MaintenanceSheet>> GetMSsByAssetTypeId(int assetTypeId);
        Task<bool> IsAlreadyCreated(
     int maintenanceSheetId,
     int jobId,
     int? assetId = null);
    }

}
