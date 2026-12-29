using MultiTenantPlatform.Domain.Models.Common;

namespace MultiTenantPlatform.Domain.Models.Entities
{
    public class Job : EntityBase, IMustHaveCompany, IActiveEntity
    {
        public Job()
        {
            JobIssues = new HashSet<JobIssue>();
            JobParts = new HashSet<JobPart>();
            JobActions = new HashSet<JobAction>();
            JobAttachments = new HashSet<JobAttachment>();
            JobSessions = new HashSet<JobSession>();
          
        }
        public int? ExternalId { get; set; }
        public int CompanyId { get; set; }
        public int? ClientId { get; set; }
        public int? ContactId { get; set; }
        public int? JobStatusId { get; set; }
        public int? JobTypeId { get; set; }
        public DateTime? JobDate { get; set; }
        public DateTime? ModifiedDate { get; set; }
        public int? EstimatedDuration { get; set; }
        public double? Latitude { get; set; }
        public double? Longitude { get; set; }
        public string? CancelReason { get; set; }
        public string? Description { get; set; }
        public int? JobPriorityId { get; set; }
        public DateTime? ScheduleDateEnd { get; set; }
        public bool? NotifyClient { get; set; }
        public bool? CashOnDelivery { get; set; }
        public Guid? UniqueCode { get; set; }
        public bool? GetSurveySignature { get; set; }
        public string? EngineerSignature { get; set; }
        public string? EngineerNameOnSignature { get; set; }
        public string? CustomerPO { get; set; }
        public string? ClientSignature { get; set; }
        public string? ClientNameOnSignature { get; set; }
        public bool? IsGenerated { get; set; }
        public string? Instruction { get; set; }
        public string? JobContact { get; set; }
        public string? JobAddress { get; set; }
        public int? AddressId { get; set; }
        public int? LeadEngineerId { get; set; }
        public string? TechComments { get; set; }
        public int? JobSubTypeId { get; set; }
        public int? JobClosingDelayId { get; set; }
        public int? PMVisitId { get; set; }
        public PMVisit? PMVisit { get; set; }
        public User CreatedByUser { get; set; }
        public JobStatus JobStatus { get; set; }
        public JobPriority JobPriority { get; set; }
        public Company Company { get; set; }
        public Client Client { get; set; }
        public Address Address { get; set; }
        public User LeadEngineer { get; set; }
        public JobType JobType { get; set; }
        public JobSubType JobSubType { get; set; }
        public Contact Contact { get; set; }
        public JobClosingDelay? JobClosingDelay { get; set; }
        public virtual ICollection<JobMS> JobMSs { get; set; }
        public virtual ICollection<JobIssue> JobIssues { get; set; }
        public virtual ICollection<JobPart> JobParts { get; set; }
        public virtual ICollection<JobAction> JobActions { get; set; }
        public virtual ICollection<JobAttachment> JobAttachments { get; set; }
        public virtual ICollection<JobSession> JobSessions { get; set; }

        public List<int> LinkedJobIds { get; set; } = new();

    }
}
