using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Infrastructure.Configurations
{
    public class JobIssueAssetConfiguration : IEntityTypeConfiguration<JobIssueAsset>
    {
        public void Configure(EntityTypeBuilder<JobIssueAsset> builder)
        {
            builder.HasKey(x => x.Id);

            builder.HasIndex(x => new
            {
                x.JobIssueId,
                x.AssetId
            }).IsUnique();

            builder.HasOne(x => x.JobIssue)
                .WithMany(x => x.JobIssueAssets)
                .HasForeignKey(x => x.JobIssueId)
                .OnDelete(DeleteBehavior.Restrict);

            builder.HasOne(x => x.Asset)
                .WithMany(x => x.JobIssueAssets)
                .HasForeignKey(x => x.AssetId)
                .OnDelete(DeleteBehavior.Restrict);
        }
    }
}
