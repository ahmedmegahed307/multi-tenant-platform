using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Microsoft.EntityFrameworkCore;
using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Infrastructure.Configurations
{
    public class MSDataConfiguration : IEntityTypeConfiguration<MSData>
    {
        public void Configure(EntityTypeBuilder<MSData> builder)
        {
            builder.HasKey(x => x.Id);
            builder.ToTable("MSDatas");

            builder.HasOne(md => md.JobMS)
                .WithMany(j => j.MSDatas)
                .HasForeignKey(md => md.JobMSId)
                .OnDelete(DeleteBehavior.NoAction);
        }
    }
}
