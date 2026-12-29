namespace MultiTenantPlatform.Shared.Enums
{
    public enum JobSessionStatusEnum
    {
        NotStarted = 1,
        StartTraveling = 2,
        StopTraveling = 3,
        StartWorking = 4,
        StopWorking = 5,
        RemoteWorking = 6,
        OnSiteWorking = 8,
        FINISHED = 9,
        REMOTEFINISHED = 10,
        RESOLVED = 11,
        RESOLVEDBYASSISTANTENGINEER=12,
        CANCELLED = 13,
    }
}
