namespace MultiTenantPlatform.Application.DTOs
{
    /// <summary>A support ticket raised by a signed-in UKFS user (stored in Hunter, the UKFS back office).</summary>
    public class CreateSupportTicketDto
    {
        public string Subject { get; set; } = string.Empty;
        public string Body { get; set; } = string.Empty;
        /// <summary>question | problem | feature | billing | other</summary>
        public string? Category { get; set; }
        /// <summary>low | normal | high | urgent</summary>
        public string? Priority { get; set; }
    }

    public class SupportTicketMessageRequestDto
    {
        public string Body { get; set; } = string.Empty;
    }
}
