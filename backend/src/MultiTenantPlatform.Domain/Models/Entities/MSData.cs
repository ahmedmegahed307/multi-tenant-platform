using MultiTenantPlatform.Domain.Models.Common;

namespace MultiTenantPlatform.Domain.Models.Entities
{
    public class MSData : EntityBase
    {
        public string? DataValue { get; set; }
        public string? Comment { get; set; }
        public required int MSFieldId { get; set; }
        public required int JobMSId { get; set; }
        public JobMS JobMS { get; set; }
    }
}
