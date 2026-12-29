using System.ComponentModel;


namespace MultiTenantPlatform.Shared.Enums
{
    public enum JobDateTypeEnum
    {

        [Description("NONE")]
        NONE,
        [Description("LOGGED")]
        LOGGED,
        [Description("ASSIGNED")]
        ASSIGNED,
        [Description("CLOSED")]
        CLOSED,
        [Description("SCHEDULED")]
        SCHEDULED,
        [Description("RESOLVED")]
        RESOLVED,
        [Description("CANCELLED")]
        CANCELLED
    }

}
