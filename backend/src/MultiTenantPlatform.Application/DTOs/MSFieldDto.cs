namespace MultiTenantPlatform.Application.DTOs
{
    public class MSFieldDto : EntityBaseDto
    {


        public required string Name { get; set; }
        public string? Description { get; set; }
        public int Order { get; set; }
        public int MaintenanceSheetId { get; set; }
        public int MSFieldTypeId { get; set; }
        public bool IsRequired { get; set; }
        public string? InitialValue { get; set; }
        public bool ShowIfEmpty { get; set; }
        public bool ShowComment { get; set; }
        public DateTime LastModifiedOn { get; set; }
        public int? PreviousId { get; set; }
        public string? FieldType { get; set; }
        public MSFieldTypeDto? MSFieldType { get; set; }


    }

    public class ReorderMSFieldDto
    {
        public int FieldId { get; set; }
        public int MaintenanceSheetId { get; set; }
        public int NewOrder { get; set; }
    }
}
