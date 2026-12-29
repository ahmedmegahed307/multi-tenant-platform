using MultiTenantPlatform.Application.DTOs;
using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Application.IServices
{
    public interface IJobMSService : IService<JobMS, JobMSDto>
    {
        Task<JobMSDto> GetJobMSByIdAsync(int id);
       
        Task<bool> IsAlreadyCreated(int maintenanceSheetId, int jobId, int? assetId =null);
        Task<IEnumerable<JobMSDto>> GetAllAsync(int jobId);
        Task AddMaintenanceSheets(
    JobIssue createdIssue,
    Job createdJob,
    JobSubType? jobSubType = null);

        Task RemoveUnusedAssetSheetsAsync(int jobId, int companyId);
    }
}
