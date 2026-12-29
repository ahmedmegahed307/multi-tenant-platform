using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Infrastructure.Configurations
{
    public class JobMSConfiguration : IEntityTypeConfiguration<JobMS>
    {
        public void Configure(EntityTypeBuilder<JobMS> builder)
        {
            builder.HasKey(x => x.Id);
            builder.ToTable("JobMSs");

            builder.HasOne(j => j.Job)
            .WithMany(j => j.JobMSs)
            .HasForeignKey(j => j.JobId)
            .IsRequired()
            .OnDelete(DeleteBehavior.NoAction);

            builder.HasOne(j => j.MaintenanceSheet)
            .WithMany(m => m.JobMSs)
            .HasForeignKey(j => j.MaintenanceSheetId)
            .IsRequired()
            .OnDelete(DeleteBehavior.NoAction);

            builder.HasMany(j => j.MSDatas)
            .WithOne(md => md.JobMS)
            .HasForeignKey(md => md.JobMSId);
        }
    }
}
