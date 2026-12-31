namespace MultiTenantPlatform.Domain.Models.Common
{
    public class CurrentUser
    {
        public int? TenantId { get; set; }
        public int UserId { get; set; }
        public string UserEmail { get; set; }
    }
}
