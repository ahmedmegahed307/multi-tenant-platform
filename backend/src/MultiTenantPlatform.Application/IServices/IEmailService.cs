using MultiTenantPlatform.Shared.Entities.Email;

namespace MultiTenantPlatform.Application.IServices
{
    public interface IEmailService
    {
        Task<bool> SendEmail(IEnumerable<string> to, string subject, string body);

        Task<bool> SendEmailWithAttachments(IEnumerable<string> to, string subject, string body, FileAttachment attachment);
    }
}
