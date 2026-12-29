namespace MultiTenantPlatform.Shared.Entities.CurrentUser
{
    public class CurrentUser
    {
        public int? CompanyId { get; set; }
        public int UserId { get; set; }
        public string UserEmail { get; set; }
    }
}
