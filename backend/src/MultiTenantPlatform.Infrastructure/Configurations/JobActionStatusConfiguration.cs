using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Infrastructure.Configurations
{
    public class JobActionStatusConfiguration : IEntityTypeConfiguration<JobActionStatus>
    {
        public void Configure(EntityTypeBuilder<JobActionStatus> builder)
        {
            builder.HasKey(x => x.Id);
            builder.Property(x => x.StatusCode).IsRequired().HasMaxLength(100);
            builder.Property(x => x.Status).IsRequired().HasMaxLength(50);
            builder.ToTable("JobActionStatuses");
        }
    }
}
