using System.ComponentModel;


namespace MultiTenantPlatform.Shared.Enums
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
