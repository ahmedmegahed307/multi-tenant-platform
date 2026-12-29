using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace MultiTenantPlatform.Application.DTOs
{
    public class MobileJobDto : EntityBaseDto
    {
        public int? ExternalId { get; set; }
        public int? SessionStatus { get; set; }
        public int? SessionId { get; set; }
        public string? JobTypeName { get; set; }
        public string? JobSubTypeName { get; set; }
        public string? ClientName { get; set; }
        public string? SiteName { get; set; }
        public string? SiteAddress { get; set; }
        public string? SiteContactName { get; set; }
        public double? SiteLatitude { get; set; }
        public double? SiteLongitude { get; set; }
        public string? SiteContactEmail { get; set; }
        public string? SiteContactNumber { get; set; }
        public string? Priority { get; set; }
        public string? TechComments { get; set; }
        public string? EngineerSignature { get; set; }
        public string? ClientSignature { get; set; }
        public DateTime? ScheduleDateEnd { get; set; }
        public int? EstimatedDuration { get; set; }
        public string? Description { get; set; }
        public List<JobMSDto>? JobMSs { get; set; }
        public List<JobIssueDto>? JobIssues { get; set; }
        public List<JobAttachmentDto>? JobAttachments { get; set; }
        public List<JobPartDto>? JobParts { get; set; }
        public UserDto? LeadEngineer { get; set; }

    }
}
