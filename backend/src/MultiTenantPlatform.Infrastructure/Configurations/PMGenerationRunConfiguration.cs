using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Infrastructure.Configurations
{
    public class PMGenerationRunConfiguration
        : IEntityTypeConfiguration<PMGenerationRun>
    {
        public void Configure(
            EntityTypeBuilder<PMGenerationRun> builder)
        {
            builder.ToTable("PMGenerationRuns");

            builder.HasKey(x => x.Id);

            builder.Property(x => x.Status)
                .IsRequired()
                .HasMaxLength(50);

            builder.HasIndex(x => new
            {
                x.TenantId,
                x.Year,
                x.Month
            });

            builder.HasIndex(x => new
            {
                x.TenantId,
                x.StartedAt
            });

            builder.HasOne<Tenant>()
                .WithMany()
                .HasForeignKey(x => x.TenantId)
                .OnDelete(DeleteBehavior.Restrict);
        }
    }
}