using MultiTenantPlatform.Domain.Enums;

namespace MultiTenantPlatform.Application.DTOs
{
    public class MobileJobSessionActionDto
    {
        public required int SessionId { get; set; }
        public required int UserId { get; set; }
        public JobSessionStatusEnum Status { get; set; }
        public DateTime ActionDate { get; set; }

    }
}
