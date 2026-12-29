using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Microsoft.EntityFrameworkCore;
using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Infrastructure.Seeds

{
    public class JobPrioritySeed : IEntityTypeConfiguration<JobPriority>
    {
        public JobPrioritySeed()
        { }

        public void Configure(EntityTypeBuilder<JobPriority> builder)
        {
            builder.HasData(
                      new JobPriority { Id = 1, Priority = "High", Name = "High" },
                      new JobPriority { Id = 2, Priority = "Normal", Name = "Normal" },
                      new JobPriority { Id = 3, Priority = "Low", Name = "Low" }
                );
        }
    }
}
