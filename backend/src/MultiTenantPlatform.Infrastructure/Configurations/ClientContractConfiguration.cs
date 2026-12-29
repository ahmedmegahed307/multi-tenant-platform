using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using MultiTenantPlatform.Infrastructure.Converters;
using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Infrastructure.Configurations
{
    public class ClientContractConfiguration
        : IEntityTypeConfiguration<ClientContract>
    {
        public void Configure(
            EntityTypeBuilder<ClientContract> builder)
        {
            builder.ToTable("ClientContracts", table =>
            {
                table.HasCheckConstraint(
                    "CK_ClientContracts_ContractDates",
                    "[ExpiryDate] IS NULL OR [ExpiryDate] >= [StartDate]");
            });

            builder.HasKey(x => x.Id);

            builder.Property(x => x.CompanyId)
                .IsRequired();

            builder.Property(x => x.ClientId)
                .IsRequired();

            builder.Property(x => x.ContractRef)
                .IsRequired()
                .HasMaxLength(100);

            builder.Property(x => x.PONumber)
                .HasMaxLength(100);

            builder.Property(x => x.StartDate)
                .HasConversion<DateOnlyConverter>()
                .HasColumnType("date")
                .IsRequired();

            builder.Property(x => x.ExpiryDate)
                .HasConversion<DateOnlyConverter>()
                .HasColumnType("date");

            // Contract reference must be unique within a company.
            builder.HasIndex(x => new
            {
                x.CompanyId,
                x.ContractRef
            })
            .IsUnique();

            // Used for retrieving contracts by client.
            builder.HasIndex(x => new
            {
                x.CompanyId,
                x.ClientId
            });

            // Client relationship.
            builder.HasOne(x => x.Client)
                .WithMany()
                .HasForeignKey(x => x.ClientId)
                .OnDelete(DeleteBehavior.Restrict);

            // Company relationship.
            builder.HasOne<Company>()
                .WithMany()
                .HasForeignKey(x => x.CompanyId)
                .OnDelete(DeleteBehavior.Restrict);
        }
    }
}