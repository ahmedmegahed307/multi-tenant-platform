using MultiTenantPlatform.Domain.Models.Common;

namespace MultiTenantPlatform.Domain.Models.Entities
{
    public class JobAttachment : EntityBase
    {
        public int JobId { get; set; }
        public required string FileName { get; set; }
        public required string FileURL { get; set; }
        public required string FileType { get; set; }
        public virtual required Job Job { get; set; }
        public virtual User? CreatedByUser { get; set; }
    }
}
