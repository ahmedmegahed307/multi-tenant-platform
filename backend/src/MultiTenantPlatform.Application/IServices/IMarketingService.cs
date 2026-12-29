using MultiTenantPlatform.Application.DTOs;
using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Application.IServices
{
    public interface IMarketingService
    {
        Task<ContactUsMessage> CreateContactUsMessageAsync(ContactUsMessageDto contactUsMessageDto);
    }
}
