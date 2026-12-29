namespace MultiTenantPlatform.Application.DTOs
{
    public class MaintenanceSheetDto : EntityBaseDto
    {


        public required string Name { get; set; }
        public string? Description { get; set; }
        public bool IsMandatory { get; set; }
        public string? VisibleOn { get; set; }
        public int? PreviousId { get; set; }
        public int CompanyId { get; set; }
        public int? CreatedByUserId { get; set; }
        public IEnumerable<int>? JobSubTypesId { get; set; }

        public IEnumerable<MSFieldDto>? MSFields { get; set; }

    }

}
