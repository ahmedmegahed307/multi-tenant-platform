using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Infrastructure.Configurations
{
    public class JobPPMConfiguration
        : IEntityTypeConfiguration<Job>
    {
        public void Configure(EntityTypeBuilder<Job> builder)
        {
            // Normal jobs do not have a PM Visit.
            builder.Property(x => x.PMVisitId)
                .IsRequired(false);

            // One PM Visit can generate only one Job.
            builder.HasOne(x => x.PMVisit)
                .WithOne(x => x.Job)
                .HasForeignKey<Job>(x => new
                {
                    x.CompanyId,
                    x.PMVisitId
                })
                .HasPrincipalKey<PMVisit>(x => new
                {
                    x.CompanyId,
                    x.Id
                })
                .OnDelete(DeleteBehavior.ClientNoAction);

            // Permanently prevent duplicate job generation.
            builder.HasIndex(x => x.PMVisitId)
                .IsUnique()
                .HasFilter("[PMVisitId] IS NOT NULL");
        }
    }
}