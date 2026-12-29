namespace MultiTenantPlatform.Application.DTOs
{
    public class JobDto : EntityBaseDto
    {
        public int? ExternalId { get; set; }
        public int CompanyId { get; set; }
        public int? ClientId { get; set; }
        public int? ContactId { get; set; }
        public int? JobTypeId { get; set; }
        public int? JobSubTypeId { get; set; }
        public string? Description { get; set; }
        public int? LeadEngineerId { get; set; }
        public List<int>? EngineerIds { get; set; }
        public string? TechComments { get; set; }
        public string? CancelReason { get; set; }
        public int? CreatedByUserId { get; set; }
        public int? PMVisitId { get; set; }
        public int? ModifiedByUserId { get; set; }
        public string? EngineerSignature { get; set; }
        public string? EngineerNameOnSignature { get; set; }
        public string? ClientSignature { get; set; }
        public string? ClientNameOnSignature { get; set; }
        public string? CompanyTermsAndConditions { get; set; }
        public string? CustomerPO { get; set; }
        public int? JobStatusId { get; set; }
        public int? JobPriorityId { get; set; }
        public int? JobClosingDelayId { get; set; }
        public DateTime? JobDate { get; set; }
        public DateTime? ScheduleDateEnd { get; set; }
        public DateTime? AssignedDate { get; set; }
        public DateTime? ModifiedDate { get; set; }
        public int? EstimatedDuration { get; set; }
        public JobTypeDto? JobType { get; set; }
        public ClientDto? Client { get; set; }
        public ContactDto? Contact { get; set; }
        public JobPriorityDto? JobPriority { get; set; }
        public JobSubTypeDto? JobSubType { get; set; }
        public UserDto? LeadEngineer { get; set; }
        public JobStatusDto? JobStatus { get; set; }
        public List<JobPartDto>? JobParts { get; set; }
        public List<JobActionDto>? JobActions { get; set; }
        public List<JobIssueDto>? JobIssues { get; set; }
        public List<JobAttachmentDto>? JobAttachments { get; set; }
        public List<JobSessionDto>? JobSessions { get; set; }
        public List<JobMSDto>? JobMSs { get; set; }
        public List<int>? LinkedJobIds { get; set; }
        public List<int>? LinkedJobExternalIds { get; set; }
        public JobClosingDelayDto? JobClosingDelay { get; set; }

        public List<LinkedJobDto>? LinkedJobs { get; set; }

    }
    public class LinkedJobDto
    {
        public int Id { get; set; }
        public int? ExternalId { get; set; }
    }

}






