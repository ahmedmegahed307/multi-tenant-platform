using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace MultiTenantPlatform.Application.DTOs
{
    public class SLABreachDto
    {
        public int Id { get; set; }
        public int? ExternalId { get; set; }

        public string? Client { get; set; }
        public string? Engineer { get; set; }
        public string Priority { get; set; } = string.Empty;

        public DateTimeOffset LoggedAt { get; set; }
        public DateTimeOffset DeadlineAt { get; set; }

        public int CompletionTimeTarget { get; set; }

        // Negative means overdue
        public int RemainingMinutes { get; set; }

        public bool IsBreached { get; set; }
    }
}
