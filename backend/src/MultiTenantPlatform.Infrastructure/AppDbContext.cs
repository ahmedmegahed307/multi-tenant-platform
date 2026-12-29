using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using MultiTenantPlatform.Domain.Models.Entities;
using MultiTenantPlatform.Infrastructure.Configurations;
using MultiTenantPlatform.Infrastructure.Seeds;


namespace MultiTenantPlatform.Infrastructure
{
    public class AppDbContext : DbContext
    {
        private readonly IConfiguration _configuration;
        public AppDbContext(DbContextOptions<AppDbContext> options, IConfiguration configuration) : base(options)
        {
            _configuration = configuration;
        }

        protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
        {

            optionsBuilder.UseSqlServer(_configuration.GetConnectionString("DefaultConnection"), sqlServerOptionsAction: sqlOptions => { sqlOptions.EnableRetryOnFailure(); });

        }

        // to search a record by soundex for AI
        [DbFunction("SOUNDEX", IsBuiltIn = true)]
        public static string SoundsLike(string query)
        {
            throw new NotImplementedException();
        }
        public DbSet<Asset> Assets { get; set; }
        public DbSet<JobIssueAsset> JobIssueAssets { get; set; }
        public DbSet<AssetType> AssetTypes { get; set; }
        public DbSet<AssetModel> AssetModels { get; set; }
        public DbSet<AssetManufacturer> AssetManufacturers { get; set; }
        public DbSet<UserRole> UserRoles { get; set; }
        public DbSet<User> Users { get; set; }
        public DbSet<Client> Clients { get; set; }
        public DbSet<Contact> Contacts { get; set; }
        public DbSet<Address> Addresses { get; set; }
        public DbSet<Company> Companies { get; set; }
        public DbSet<Notification> Notifications { get; set; }
        public DbSet<EngineerLocation> EngineerLocations { get; set; }
        public DbSet<JobAttachment> JobAttachments { get; set; }
        public DbSet<JobAction> JobActions { get; set; }
        public DbSet<JobActionStatus> JobActionStatuses { get; set; }
        public DbSet<JobSession> JobSessions { get; set; }
        public DbSet<JobSessionStatus> JobSessionStatuses { get; set; }
        public DbSet<JobType> JobTypes { get; set; }
        public DbSet<JobSubType> JobSubTypes { get; set; }
        public DbSet<JobStatus> JobStatuses { get; set; }
        public DbSet<Job> Jobs { get; set; }
        public DbSet<SLA> SLAs { get; set; }
        public DbSet<JobActionType> JobActionTypes { get; set; }
        public DbSet<MSFieldType> MSFieldTypes { get; set; }
        public DbSet<MaintenanceSheet> MaintenanceSheets { get; set; }
        public DbSet<MSField> MSFields { get; set; }
        public DbSet<MSData> MSDatas { get; set; }
        public DbSet<MSJobSubType> MSJobSubTypes { get; set; }
        public DbSet<MSAssetType> MSAssetTypes { get; set; }
        public DbSet<JobMS> JobMSs { get; set; }
        public DbSet<JobPriority> JobPriorities { get; set; }
        public DbSet<JobIssue> JobIssues { get; set; }
        public DbSet<UserLocation> UserLocations { get; set; }
    
        public DbSet<Product> Products { get; set; }
        public DbSet<Category> Categories { get; set; }
        public DbSet<JobPart> JobParts { get; set; }
        public DbSet<SchedulerEvent> SchedulerEvents { get; set; }
        public DbSet<ContactUsMessage> ContactUsMessages { get; set; }
        public DbSet<OfflineDiagnostic> OfflineDiagnostics { get; set; }

        // PPM
        public DbSet<ClientContract> ClientContracts { get; set; }

        public DbSet<PMLine> PMLines { get; set; }

        public DbSet<PMLineAsset> PMLineAssets { get; set; }

        public DbSet<PMVisit> PMVisits { get; set; }
        public DbSet<PMGenerationRun> PMGenerationRuns { get; set; }

        public DbSet<PMGenerationRunItem> PMGenerationRunItems { get; set; }
        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            // apply configurations
            modelBuilder.ApplyConfiguration(new AddressConfiguration());
            modelBuilder.ApplyConfiguration(new CompanyConfiguration());
            modelBuilder.ApplyConfiguration(new ContactConfiguration());
            modelBuilder.ApplyConfiguration(new JobConfiguration());
            modelBuilder.ApplyConfiguration(new JobStatusConfiguration());
            modelBuilder.ApplyConfiguration(new JobTypeConfiguration());
            modelBuilder.ApplyConfiguration(new UserConfiguration());
            modelBuilder.ApplyConfiguration(new UserRoleConfiguration());
            modelBuilder.ApplyConfiguration(new JobSessionConfiguration());
            modelBuilder.ApplyConfiguration(new JobActionStatusConfiguration());
            modelBuilder.ApplyConfiguration(new JobActionConfiguration());
            modelBuilder.ApplyConfiguration(new JobMSConfiguration());
            modelBuilder.ApplyConfiguration(new ContactUsMessageConfiguration());
            modelBuilder.ApplyConfiguration(new JobIssueAssetConfiguration());
            // PPM configurations
            modelBuilder.ApplyConfiguration(
                new ClientContractConfiguration());

            modelBuilder.ApplyConfiguration(
                new PMLineConfiguration());

            modelBuilder.ApplyConfiguration(
                new PMLineAssetConfiguration());

            modelBuilder.ApplyConfiguration(
                new PMVisitConfiguration());

            modelBuilder.ApplyConfiguration(
                new JobPPMConfiguration());
            modelBuilder.ApplyConfiguration(
                 new PMGenerationRunConfiguration());

            modelBuilder.ApplyConfiguration(
                new PMGenerationRunItemConfiguration());
            // apply seeds

            modelBuilder.ApplyConfiguration(new MSFieldTypeSeed());
            modelBuilder.ApplyConfiguration(new CompanySeed());
            modelBuilder.ApplyConfiguration(new JobActionStatusSeed());
            modelBuilder.ApplyConfiguration(new JobPrioritySeed());
            modelBuilder.ApplyConfiguration(new JobSessionStatusSeed());
            modelBuilder.ApplyConfiguration(new JobStatusSeed());
            modelBuilder.ApplyConfiguration(new UserRoleSeed());
        }

    }
}
