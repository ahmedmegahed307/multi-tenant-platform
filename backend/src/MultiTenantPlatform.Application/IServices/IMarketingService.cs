using MultiTenantPlatform.Domain.Models.Entities;
using MultiTenantPlatform.Shared.DTOs;

namespace MultiTenantPlatform.Application.IServices
{
    public interface IMarketingService
    {
        Task<ContactUsMessage> CreateContactUsMessageAsync(ContactUsMessageDto contactUsMessageDto);
    }
}
