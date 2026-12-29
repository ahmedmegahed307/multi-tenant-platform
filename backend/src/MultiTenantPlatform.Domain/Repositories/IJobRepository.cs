using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Domain.Repositories
{
    public interface IJobRepository : IGenericRepository<Job>
    {
        Task<Job> GetJobByIdAsync(int id);
        Task<Job> LogJobFromVisitAsync(User user, Job logJob, int source);
        Task<IEnumerable<Job>> GetAllJobsByClientIdAsync(int clientId, int? jobStatusId);
        Task<Dictionary<int, int>> GetJobCountsByStatusAsync(int companyId);

        Task<(int, IReadOnlyList<Job>)> GetAllJobPagedAsync(
            bool isActive,
            int companyId,
            string keyword,
            string statusIds,
            int page,
            int size
        );

        Task<IReadOnlyList<Job>> GetAllJobAsync(
            bool isActive,
            int companyId,
            string keyword,
            string statusIds
        );

        Task<Job> GetDetails(int jobId, int? companyId);
        Task<Job> GetWorkDocketDetails(int jobId);
        Task<Job> GetServiceReportDetails(int jobId);
        Task<Job> GetSignature(int jobId);
        Task<List<Job>> GetSLAMonitorCandidatesAsync(int companyId);
    }
}
