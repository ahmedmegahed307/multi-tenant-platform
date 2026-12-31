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
            int tenantId);

        Task<PMVisit?> GetVisitAsync(
            int id,
            int tenantId);

        Task<List<PMVisit>> GetAllOccurrencesAsync(
            int pmLineId,
            int tenantId);

        Task<List<PMVisit>> GetVisitsByPeriodAsync(
            int tenantId,
            DateOnly dateFrom,
            DateOnly dateToExclusive);

        Task<Job?> GetGeneratedJobAsync(
            int pmVisitId,
            int tenantId);

        Task<List<int>> GetJobIssueAssetIdsAsync(
    int jobIssueId,
    int tenantId);
    }
}