namespace MultiTenantPlatform.Domain.Models.Entities
{
    public class EngineerLocation 
    {
        public int Id { get; set; }
        public int? JobId { get; set; }
        public int? JobSessionId { get; set; }

        public int EngineerId { get; set; }

        public int CompanyId { get; set; }

        public decimal Latitude { get; set; }

        public decimal Longitude { get; set; }

        public required string Action { get; set; }

        // When action/location occurred on device
        public DateTime ActionDate { get; set; }

        // When API received the record
        public DateTime CreatedAt { get; set; }

        public bool IsActive { get; set; } = true;
        public User? Engineer { get; set; }

    }
}
