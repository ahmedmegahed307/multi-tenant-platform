namespace MultiTenantPlatform.Application.DTOs
{
    public class JobQueryResultDto
    {

        public int? JobId { get; set; }
        public int? JobExternalId { get; set; }
        public DateTime? JobDate { get; set; }
        public DateTime? ScheduleDateEnd { get; set; }
        public DateTime? AssignedDate { get; set; }
        public int? EstimatedDuration { get; set; }
        public string? Description { get; set; }
        public string? Resolution { get; set; }
        public int? ClientId { get; set; }
        public string? ClientName { get; set; }
        public string? CustomerPO { get; set; }
        public double TotalTravelTime { get; set; }
        public double TotalWorkTime { get; set; }
        public string? AddressLine1 { get; set; }
        public string? AddressLine2 { get; set; }
        public string? City { get; set; 
        }

        public int? JobTypeId { get; set; }
        public string? JobTypeName { get; set; }
        public int? JobSubTypeId { get; set; }
        public string? JobSubTypeName { get; set; }
        public int? LeadEngineerId { get; set; }
        public string? EngineerName { get; set; }
        public int? PriorityId { get; set; }
        public string? PriorityName { get; set; }
        public int? StatusId { get; set; }
        public string? StatusName { get; set; }

    }



}

