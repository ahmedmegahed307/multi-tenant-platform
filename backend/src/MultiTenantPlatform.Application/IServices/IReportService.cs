using MultiTenantPlatform.Application.DTOs;
using MultiTenantPlatform.Domain.Models;

namespace MultiTenantPlatform.Application.IServices
{
    public interface IReportService
    {
        Task<IEnumerable<JobQueryResultDto>> GetJobQueryReportData(JobQueryFilterDto filterDto);

        Task<IEnumerable<object>> GetTimeSheetReportData(TimeSheetFilterDto filterDto);

    }
}
