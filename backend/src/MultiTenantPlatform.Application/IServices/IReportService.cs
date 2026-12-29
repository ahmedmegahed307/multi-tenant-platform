using MultiTenantPlatform.Domain.Models;
using MultiTenantPlatform.Shared.DTOs;

namespace MultiTenantPlatform.Application.IServices
{
    public interface IReportService
    {
        Task<IEnumerable<JobQueryResultDto>> GetJobQueryReportData(JobQueryFilterDto filterDto);

        Task<IEnumerable<object>> GetTimeSheetReportData(TimeSheetFilterDto filterDto);

    }
}
