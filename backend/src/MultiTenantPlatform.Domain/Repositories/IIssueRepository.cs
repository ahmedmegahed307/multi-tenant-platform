using Microsoft.EntityFrameworkCore;
using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Domain.Repositories
{
    public interface IIssueRepository : IGenericRepository<JobIssue>
    {
        Task<IEnumerable<JobIssue>> GetAllAsync(int jobId);
        Task<bool> AreAllIssuesResolved(int jobId, int engineerId);
        
    }
}
