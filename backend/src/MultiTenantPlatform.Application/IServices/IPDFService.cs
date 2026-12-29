using Microsoft.AspNetCore.Http;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using MultiTenantPlatform.Domain.Models.Common;

namespace MultiTenantPlatform.Application.IServices
{
    public interface IPDFService
    {
        Task<bool> SendWorkDocketToClient(FileAttachment pdf, int clientId);
        Task<bool> SendServiceReportToClient(FileAttachment pdf, int clientId);
    }
}
