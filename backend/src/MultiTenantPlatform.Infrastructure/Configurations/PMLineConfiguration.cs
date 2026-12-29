using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using MultiTenantPlatform.Infrastructure.Converters;
using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Infrastructure.Configurations
{
    public class PMLineConfiguration
        : IEntityTypeConfiguration<PMLine>
    {
        public void Configure(
            EntityTypeBuilder<PMLine> builder)
        {
            builder.ToTable("PMLines", table =>
            {
                table.HasCheckConstraint(
                    "CK_PMLines_VisitsPerYear",
                    "[VisitsPerYear] IN (1, 2, 3, 4, 6, 12)");

                table.HasCheckConstraint(
                    "CK_PMLines_EstimatedDuration",
                    "[EstimatedDuration] > 0");

                table.HasCheckConstraint(
                    "CK_PMLines_AmountPerVisit",
                    "[AmountPerVisit] >= 0");

                table.HasCheckConstraint(
                    "CK_PMLines_ExternalId",
                    "[ExternalId] > 0");
            });

            builder.HasKey(x => x.Id);

            builder.Property(x => x.CompanyId)
                .IsRequired();

            builder.Property(x => x.ClientContractId)
                .IsRequired();

            builder.Property(x => x.ExternalId)
                .IsRequired();

            builder.Property(x => x.RecurrenceEffectiveDate)
    .HasConversion<DateOnlyConverter>()
    .HasColumnType("date");

            builder.Property(x => x.Description)
                .IsRequired();

            builder.Property(x => x.VisitsPerYear)
                .IsRequired();

            builder.Property(x => x.FirstServiceDate)
                .HasConversion<DateOnlyConverter>()
                .HasColumnType("date")
                .IsRequired();

            builder.Property(x => x.EstimatedDuration)
                .IsRequired();

            builder.Property(x => x.JobSubTypeId)
                .IsRequired();

            builder.Property(x => x.AmountPerVisit)
                .HasPrecision(18, 2)
                .IsRequired();

            // PM Line number must be unique within the contract.
            builder.HasIndex(x => new
            {
                x.CompanyId,
                x.ClientContractId,
                x.ExternalId
            })
            .IsUnique();

            // Contract relationship, including company validation.
            builder.HasOne(x => x.ClientContract)
                .WithMany(x => x.PMLines)
                .HasForeignKey(x => new
                {
                    x.CompanyId,
                    x.ClientContractId
                })
                .HasPrincipalKey(x => new
                {
                    x.CompanyId,
                    x.Id
                })
                .OnDelete(DeleteBehavior.Restrict);

            // Job subtype relationship.
            builder.HasOne(x => x.JobSubType)
                .WithMany()
                .HasForeignKey(x => x.JobSubTypeId)
                .OnDelete(DeleteBehavior.Restrict);
        }
    }
}