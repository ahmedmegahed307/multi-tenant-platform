using MultiTenantPlatform.Application.IServices;
using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using MultiTenantPlatform.Domain.Models;
using MultiTenantPlatform.Domain.Models.Common;
using MultiTenantPlatform.Application.DTOs;

namespace MultiTenantPlatform.Application.Services
{
    public class PDFService : IPDFService
    {
        private readonly IEmailService _emailService;
        private readonly IClientService _clientService;

        public PDFService(IEmailService emailService, IClientService clientService)
        {
            _emailService = emailService;
            _clientService = clientService;
        }

        public async Task<bool> SendWorkDocketToClient(FileAttachment pdf, int clientId)
        {
            ValidateFileAttachment(pdf);
            ValidateClientId(clientId);

            var client = await _clientService.GetByIdAsync(clientId);
            if (client == null)
            {
                return false;
            }

            var emailTo = new List<string> { "ahmedmegahed307@gmail.com", client?.PrimaryContactEmail };
            var subject = pdf.Filename;
            var body = EmailBody(pdf, client);
            return true; // Placeholder for actual email sending logic
                         // return await _emailService.SendEmailWithAttachments(emailTo, subject, body, pdf);
        }

        public async Task<bool> SendServiceReportToClient(FileAttachment pdf, int clientId)
        {
            ValidateFileAttachment(pdf);
            ValidateClientId(clientId);

            var client = await _clientService.GetByIdAsync(clientId);
            if (client == null)
            {
                return false;
            }

            var emailTo = new List<string> { "ahmedmegahed307@gmail.com", client?.PrimaryContactEmail };
            var subject = pdf.Filename;
            var body = EmailBody(pdf, client);
            return true; // Placeholder for actual email sending logic
                         // return await _emailService.SendEmailWithAttachments(emailTo, subject, body, pdf);
        }

        private string EmailBody(FileAttachment pdf, ClientDto client)
        {
            var body = $@"
            <!DOCTYPE html>
            <html>
            <head>
                <style>
                    body {{
                        font-family: Arial, sans-serif;
                        margin: 0;
                        padding: 0;
                        background-color: #f6f6f6;
                    }}
                    .container {{
                        width: 100%;
                        max-width: 600px;
                        margin: 0 auto;
                        background-color: #ffffff;
                        padding: 20px;
                        border-radius: 10px;
                        box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
                    }}
                    .header {{
                        background-color: #00ABB6;
                        color: white;
                        padding: 10px 0;
                        text-align: center;
                        border-top-left-radius: 10px;
                        border-top-right-radius: 10px;
                    }}
                    .content {{
                        margin: 20px 0;
                    }}
                    .footer {{
                        text-align: center;
                        color: #888888;
                        font-size: 12px;
                        padding: 10px 0;
                    }}
                    .btn {{
                        display: inline-block;
                        padding: 10px 20px;
                        font-size: 16px;
                        color: white;
                        background-color: #00ABB6;
                        text-decoration: none;
                        border-radius: 5px;
                        margin-top: 20px;
                    }}
                    .attachment {{
                        margin-top: 20px;
                        padding: 10px;
                        border: 1px solid #dddddd;
                        border-radius: 5px;
                        background-color: #f9f9f9;
                    }}
                </style>
            </head>
            <body>
                <div class='container'>
                    <div class='header'>
                        <h1>{pdf.Filename}</h1>
                    </div>
                    <div class='content'>
                        <p>Dear {client?.Name},</p>
                        <p>Please find the attached file for your reference.</p>
                        <p>We appreciate your attention to this document. If you have any questions or require further information, please feel free to contact us.</p>
                        <div class='attachment'>
                            <p><strong>Attachment:</strong> {pdf.Filename}</p>
                        </div>
                    </div>
                    <div class='footer'>
                        <p>If you have any questions or need assistance, feel free to contact us at support@afsgo.com.</p>
                        <p>&copy; {DateTime.Now.Year} MultiTenantPlatform. All rights reserved.</p>
                    </div>
                </div>
            </body>
            </html>
            ";

            return body;
        }

        private void ValidateFileAttachment(FileAttachment pdf)
        {
            if (pdf == null)
            {
                throw new ArgumentNullException(nameof(pdf), "File attachment cannot be null.");
            }
            if (string.IsNullOrEmpty(pdf.Filename))
            {
                throw new ArgumentException("File name cannot be null or empty.", nameof(pdf.Filename));
            }
        }

        private void ValidateClientId(int clientId)
        {
            if (clientId <= 0)
            {
                throw new ArgumentException("Invalid client ID.", nameof(clientId));
            }
        }
    }
}
