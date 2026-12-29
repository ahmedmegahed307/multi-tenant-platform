using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Domain.Repositories
{
    public interface IReportRepository
    {
        Task<IEnumerable<Job>> GetJobQueryReportData( DateTime? dateFrom, DateTime? dateTo, int? jobTypeId, int? jobSubTypeId, int? jobStatusId, int? jobPriorityId, int? clientId, int? companyId);

        Task<IEnumerable<object>> GetTimeSheetReportData(int companyId, DateTime? dateFrom, DateTime? dateTo, List<int>? engineersId);
    }
}
