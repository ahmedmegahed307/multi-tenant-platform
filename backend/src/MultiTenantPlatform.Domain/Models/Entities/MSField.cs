using MultiTenantPlatform.Domain.Models.Common;

namespace MultiTenantPlatform.Domain.Models.Entities
{
    public class MSField : EntityBase, IActiveEntity
    {
        public string Name { get; set; }
        public string? Description { get; set; }
        public int Order { get; set; }
        public bool IsRequired { get; set; }
        public string? InitialValue { get; set; }
        public bool ShowIfEmpty { get; set; }
        public bool ShowComment { get; set; }
        public DateTime LastModifiedOn { get; set; }
        public int? PreviousId { get; set; }
        public int MaintenanceSheetId { get; set; }
        public int MSFieldTypeId { get; set; }
        public virtual MaintenanceSheet MaintenanceSheet { get; set; }

        public virtual MSFieldType MSFieldType { get; set; }
    }
}
