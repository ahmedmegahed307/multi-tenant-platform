namespace MultiTenantPlatform.Domain.Models.Entities
{
    public class JobPriority
    {
        public int Id { get; set; }
        public required string Priority { get; set; }
        public required string Name { get; set; }
    }
}
