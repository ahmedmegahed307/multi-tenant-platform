namespace MultiTenantPlatform.Application.DTOs
{
    public class EngineerLocationDto
    {
        public int Id { get; set; }

        public int EngineerId { get; set; }

        public string? EngineerName { get; set; }

        public int CompanyId { get; set; }

        public decimal Latitude { get; set; }

        public decimal Longitude { get; set; }

        public required string Action { get; set; }

        public DateTime ActionDate { get; set; }

        public int? JobId { get; set; }

        public int? JobSessionId { get; set; }
    }
    public class EngineerLocationCreateDto
    {
        public decimal Latitude { get; set; }

        public decimal Longitude { get; set; }

        public required string Action { get; set; }

        public DateTime ActionDate { get; set; }

        public int? JobId { get; set; }

        public int? JobSessionId { get; set; }
    }
}
