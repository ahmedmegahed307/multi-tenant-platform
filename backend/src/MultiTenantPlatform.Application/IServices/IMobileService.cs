using MultiTenantPlatform.Shared.DTOs;
using MultiTenantPlatform.Shared.Enums;

namespace MultiTenantPlatform.Application.IServices
{
    public interface IMobileService
    {
        Task<IEnumerable<MobileJobDto>> GetAllJobsByEngineerIdAsync(int engineerId);
        Task<MobileJobDto> GetJobByIdAsync(int jobId, int engineerId);
        Task UpdateIssueResolutionAsync(MobileIssueResolutionUpdateDto dto);
        Task UpdateSessionStatusAsync(MobileJobSessionActionDto dto);
        Task CloseJobByLeadEngineer(CloseJobDto dto);
        Task CloseJobByAssistantEngineer(CloseJobDto dto);
        Task<bool> CreateIssue(MobileJobIssueDto dto);

        Task CreateEngineerLocationAsync(int engineerId,EngineerLocationCreateDto dto);

        Task<IEnumerable<EngineerLocationDto>> GetLatestEngineerLocationsTodayAsync(int companyId);
    }
}
