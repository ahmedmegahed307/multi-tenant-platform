using System.ComponentModel;


namespace MultiTenantPlatform.Domain.Enums
{
    public enum JobActionSourceEnum
    {
        NONE,

        [Description("Admin")]
        Admin,

        [Description("Client")]
        Client,

        [Description("Mobile")]
        Mobile,

        [Description("PPM")]
        PPM,
    }
}
