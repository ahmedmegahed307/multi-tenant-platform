using MultiTenantPlatform.Domain.Models.Entities;
using System;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace MultiTenantPlatform.Domain.Repositories
{
    public interface IPMVisitRepository
        : IGenericRepository<PMVisit>
    {
        Task<List<PMVisit>> GetVisitsByPMLineIdAsync(
            int pmLineId,
            int companyId);

        Task<PMVisit?> GetVisitAsync(
            int id,
            int companyId);

        Task<List<PMVisit>> GetAllOccurrencesAsync(
            int pmLineId,
            int companyId);

        Task<List<PMVisit>> GetVisitsByPeriodAsync(
            int companyId,
            DateOnly dateFrom,
            DateOnly dateToExclusive);

        Task<Job?> GetGeneratedJobAsync(
            int pmVisitId,
            int companyId);

        Task<List<int>> GetJobIssueAssetIdsAsync(
    int jobIssueId,
    int companyId);
    }
}