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
    public class JobActionConfiguration : IEntityTypeConfiguration<JobAction>
    {
        public void Configure(EntityTypeBuilder<JobAction> builder)
        {
            builder.HasKey(x => x.Id);
            builder.Property(x => x.Comments).HasMaxLength(300);
            builder.ToTable("JobActions");
        }
    }
}
