using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Application.IServices
{
    public interface ISampleDataService
    {
        public Task<IEnumerable<object>> GenerateSampleData(User user);
        public Task GenerateSampleJobs();
    }
}
