using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace MultiTenantPlatform.Application.DTOs
{
    public class JobImportDto
    {
   

        // Excel: Client Code
        public string? ClientCode { get; set; }

        // Excel: Client Name
        public string? ClientName { get; set; }

        // Excel: Job Type
        public string? JobTypeName { get; set; }

        // Excel: Job Priority
        public string? JobPriority { get; set; }

        // Excel: Fieldworker Name
        public string? EngineerName { get; set; }

        // Excel: Start Date + Start Time
        public DateTime? JobDate { get; set; }

        // Excel: Finish Date + Finish Time
        public DateTime? ScheduleDateEnd { get; set; }

        // Excel: Service Description
        public string? Description { get; set; }

        // Excel: Special Instructions
        public string? Instruction { get; set; }

        // Excel: Street 1, Street 2, Suburb, Postcode, State, Country
        public string? Street1 { get; set; }
        public string? Street2 { get; set; }
        public string? Suburb { get; set; }
        public string? PostCode { get; set; }
        public string? State { get; set; }
        public string? Country { get; set; }

        // Excel contact information
        public string? ContactName { get; set; }
        public string? Email { get; set; }
        public string? Mobile { get; set; }
        public string? Phone { get; set; }

        // Excel: Notes
        public string? Notes { get; set; }

        // Excel: Completion Notes
        public string? CompletionNotes { get; set; }
    }


    public class JobImportResultDto
    {
        public int TotalRows { get; set; }
        public int SuccessCount { get; set; }
        public int FailedCount { get; set; }

        public List<JobImportErrorDto> Errors { get; set; } = new();
    }


    public class JobImportErrorDto
    {
        public int RowNumber { get; set; }

        public string? ClientName { get; set; }

        public string? Error { get; set; }
    }
}
