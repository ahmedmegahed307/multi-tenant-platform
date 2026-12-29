using Microsoft.Extensions.Configuration;
using SendGrid;
using SendGrid.Helpers.Mail;
using Azure;
using MultiTenantPlatform.Shared.Entities.Email;
using MultiTenantPlatform.Application.IServices;

namespace MultiTenantPlatform.Application.Services
{
    public class EmailService : IEmailService
    {
        private readonly ISendGridClient _sendGridClient;
        private readonly IConfiguration _configuration;
        public EmailService(IConfiguration configuration)
        {
            _configuration = configuration;
            _sendGridClient = new SendGridClient(new SendGridClientOptions() { ApiKey = _configuration.GetSection("AppSettings:SendGridApiKey").Value! });
        }
        public async Task<bool> SendEmail(IEnumerable<string> to, string subject, string body)
        {
            var message = new SendGridMessage()
            {
                Subject = subject,
                From = new EmailAddress() { Email = "support@afsgo.com", Name = "UKFS Support" },
                HtmlContent = body,
            };

            message.AddTos(to.Select(email => new EmailAddress(email)).ToList());

            var response = await _sendGridClient.SendEmailAsync(message);

            return response.IsSuccessStatusCode;
        }

        public async Task<bool> SendEmailWithAttachments(IEnumerable<string> to, string subject, string body, FileAttachment attachment)
        {
            var message = new SendGridMessage()
            {
                Subject = subject,
                HtmlContent = body,
                From = new EmailAddress() { Email = "support@afsgo.com", Name = "UKFS Support" },
                Attachments = new List<SendGrid.Helpers.Mail.Attachment>
                {
                    new SendGrid.Helpers.Mail.Attachment
                    {
                        Content = Convert.ToBase64String(attachment.StreamedData),
                        Filename = attachment.Filename,
                        Type = "application/pdf",
                        Disposition = "attachment"
                    }
                }
            };

            message.AddTos(to.Select(email => new EmailAddress(email)).ToList());

            var response = await _sendGridClient.SendEmailAsync(message);
            return response.IsSuccessStatusCode;
        }
    }
}
