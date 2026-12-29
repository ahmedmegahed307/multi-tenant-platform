using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Infrastructure.Configurations
{
    public class PMLineAssetConfiguration
        : IEntityTypeConfiguration<PMLineAsset>
    {
        public void Configure(
            EntityTypeBuilder<PMLineAsset> builder)
        {
            builder.ToTable("PMLineAssets");

            builder.HasKey(x => x.Id);

            builder.Property(x => x.CompanyId)
                .IsRequired();

            builder.Property(x => x.PMLineId)
                .IsRequired();

            builder.Property(x => x.AssetId)
                .IsRequired();

            // Prevent duplicate assets within the same PM Line.
            builder.HasIndex(x => new
            {
                x.PMLineId,
                x.AssetId
            })
            .IsUnique();

            // PM Line relationship, including company validation.
            builder.HasOne(x => x.PMLine)
                .WithMany(x => x.PMLineAssets)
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

            // Asset relationship.
            builder.HasOne(x => x.Asset)
                .WithMany()
                .HasForeignKey(x => x.AssetId)
                .OnDelete(DeleteBehavior.Restrict);
        }
    }
}