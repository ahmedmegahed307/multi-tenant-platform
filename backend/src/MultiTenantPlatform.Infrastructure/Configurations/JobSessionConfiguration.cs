using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Microsoft.EntityFrameworkCore;
using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Infrastructure.Configurations
{
    public class JobSessionConfiguration : IEntityTypeConfiguration<JobSession>
    {
        public void Configure(EntityTypeBuilder<JobSession> builder)
        {
            builder.HasKey(x => x.Id);
            builder.ToTable("JobSessions");

            builder
           .HasOne(js => js.CreatedByUser)
           .WithMany()
           .HasForeignKey(js => js.CreatedByUserId)
           .OnDelete(DeleteBehavior.Restrict);
        }
    }
}
