using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Domain.Repositories
{
    public interface IMarketingRepository
    {
        Task<ContactUsMessage> AddContactUsMessageAsync(ContactUsMessage entity);
    }
}
