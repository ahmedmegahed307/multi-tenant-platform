using MultiTenantPlatform.Domain.Models.Common;

namespace MultiTenantPlatform.Domain.Models.Entities
{
    public class UserLocation : EntityBase
    {
        public int? UserId { get; set; }
        public double? Latitude { get; set; }
        public double? Longitude { get; set; }
        public DateTime? GPSDate { get; set; }
        public int? JobId { get; set; }
        public int? JobSessionId { get; set; }
        public int? JobActionId { get; set; }
    }
}
