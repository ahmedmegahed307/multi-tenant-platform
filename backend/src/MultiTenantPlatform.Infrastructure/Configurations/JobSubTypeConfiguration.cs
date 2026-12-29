using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Infrastructure.Configurations
{
    public class JobSubTypeConfiguration : IEntityTypeConfiguration<JobSubType>
    {
        public void Configure(EntityTypeBuilder<JobSubType> builder)
        {
            builder.ToTable("JobSubTypes");
        }
    }
}
