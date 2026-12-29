using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using MultiTenantPlatform.Infrastructure.Converters;
using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Infrastructure.Configurations
{
    public class PMGenerationRunItemConfiguration
        : IEntityTypeConfiguration<PMGenerationRunItem>
    {
        public void Configure(
            EntityTypeBuilder<PMGenerationRunItem> builder)
        {
            builder.ToTable("PMGenerationRunItems");

            builder.HasKey(x => x.Id);

            builder.Property(x => x.Outcome)
                .IsRequired()
                .HasMaxLength(50);

            builder.Property(x => x.ContractRef)
                .IsRequired()
                .HasMaxLength(100);

            builder.Property(x => x.Description)
                .IsRequired();

            builder.Property(x => x.PlannedDate)
                .HasConversion<DateOnlyConverter>()
                .HasColumnType("date");

            builder.HasIndex(x => new
            {
                x.PMGenerationRunId,
                x.PMVisitId
            })
            .IsUnique();

            builder.HasOne(x => x.PMGenerationRun)
                .WithMany(x => x.Items)
                .HasForeignKey(x => new
                {
                    x.CompanyId,
                    x.PMGenerationRunId
                })
                .HasPrincipalKey(x => new
                {
                    x.CompanyId,
                    x.Id
                })
                .OnDelete(DeleteBehavior.Restrict);

            builder.HasOne(x => x.PMVisit)
                .WithMany()
                .HasForeignKey(x => new
                {
                    x.CompanyId,
                    x.PMVisitId
                })
                .HasPrincipalKey(x => new
                {
                    x.CompanyId,
                    x.Id
                })
                .OnDelete(DeleteBehavior.Restrict);

            builder.HasOne<Job>()
                .WithMany()
                .HasForeignKey(x => x.JobId)
                .OnDelete(DeleteBehavior.ClientNoAction);
        }
    }
}