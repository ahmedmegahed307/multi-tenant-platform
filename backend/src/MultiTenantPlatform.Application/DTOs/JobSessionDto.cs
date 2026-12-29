namespace MultiTenantPlatform.Application.DTOs
{
    public class JobSessionDto : EntityBaseDto
    {
        public int? JobId { get; set; }
        public int? JobSessionStatusId { get; set; }
        public bool IncludeInWorkDocket { get; set; } 
        public DateTime? ScheduleDate { get; set; }
        public DateTime? TravelStart { get; set; }
        public DateTime? TravelEnd { get; set; }
        public DateTime? WorkStart { get; set; }
        public DateTime? WorkEnd { get; set; }
        public DateTime ModifiedDate { get; set; }
        public bool? IsTraveling { get; set; }
        public bool? IsWorking { get; set; }
        public int? CreatedByUserId { get; set; }
        public int? EngineerAssignedId { get; set; }
        public virtual UserDto? EngineerAssigned { get; set; }

        public JobSessionStatusDto? JobSessionStatus { get; set; }



    }
    public class JobSessionStatusDto
    {
        public int? Id { get; set; }
        public required string Status { get; set; }

    }


}
