using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace MultiTenantPlatform.Domain.Models.Entities
{
    public class OfflineDiagnostic
    {
        public int Id { get; set; }
        public System.DateTime RequestTime { get; set; }
        public System.DateTime ResponseTime { get; set; }

        public int? UserId { get; set; }
        public string? UserEmail { get; set; }
        public int? EventLevel { get; set; }
        public string? AppVersion { get; set; }
        public string? AuthToken { get; set; }
        public string? RequestMethod { get; set; }
        public string? Controller { get; set; }
        public string? QueryParameters { get; set; }
        public string? RequestContent { get; set; }
        public string? ResponseContent { get; set; }
        public string? ExcStackTrace { get; set; }
        public string? ExcMessage { get; set; }

    }
}
