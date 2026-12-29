using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using MultiTenantPlatform.Infrastructure.Converters;
using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Infrastructure.Configurations
{
    public class PMVisitConfiguration
        : IEntityTypeConfiguration<PMVisit>
    {
        public void Configure(
            EntityTypeBuilder<PMVisit> builder)
        {
            builder.ToTable("PMVisits", table =>
            {
                table.HasCheckConstraint(
                    "CK_PMVisits_EstimatedDuration",
                    "[EstimatedDuration] > 0");

                table.HasCheckConstraint(
                    "CK_PMVisits_AmountPerVisit",
                    "[AmountPerVisit] IS NULL OR [AmountPerVisit] >= 0");

                table.HasCheckConstraint(
                    "CK_PMVisits_ExternalId",
                    "[ExternalId] > 0");
            });

            builder.HasKey(x => x.Id);

            builder.Property(x => x.CompanyId)
                .IsRequired();

            builder.Property(x => x.PMLineId)
                .IsRequired();

            builder.Property(x => x.ExternalId)
                .IsRequired();

            builder.Property(x => x.OccurrenceDate)
                .HasConversion<DateOnlyConverter>()
                .HasColumnType("date")
                .IsRequired();

            builder.Property(x => x.PlannedDate)
                .HasConversion<DateOnlyConverter>()
                .HasColumnType("date")
                .IsRequired();

            builder.Property(x => x.EstimatedDuration)
                .IsRequired();

            builder.Property(x => x.GeneratedAt)
                .HasColumnType("datetimeoffset");

            builder.Property(x => x.PONumber)
                .HasMaxLength(100);

            builder.Property(x => x.AmountPerVisit)
                .HasPrecision(18, 2);

            // Visit number must be unique within a PM Line.
            builder.HasIndex(x => new
            {
                x.PMLineId,
                x.ExternalId
            })
            .IsUnique();

            // Prevent duplicate occurrences of the same PM Line.
            builder.HasIndex(x => new
            {
                x.PMLineId,
                x.OccurrenceDate
            })
            .IsUnique();

            // Used by the monthly PPM Generator.
            builder.HasIndex(x => new
            {
                x.CompanyId,
                x.PlannedDate
            });

            // PM Line relationship, including company validation.
            builder.HasOne(x => x.PMLine)
                .WithMany(x => x.PMVisits)
                .HasForeignKey(x => new
                {
                    x.CompanyId,
                    x.PMLineId
                })
                .HasPrincipalKey(x => new
                {
                    x.CompanyId,
                    x.Id
                })
                .OnDelete(DeleteBehavior.Restrict);

            // User who generated the visit.
            builder.HasOne(x => x.GeneratedByUser)
                .WithMany()
                .HasForeignKey(x => x.GeneratedByUserId)
                .OnDelete(DeleteBehavior.ClientNoAction);
        }
    }
}