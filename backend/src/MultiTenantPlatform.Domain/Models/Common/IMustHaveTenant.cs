namespace MultiTenantPlatform.Domain.Models.Common
{
    public interface IMustHaveTenant
    {
        int TenantId { get; set; }
    }
}
