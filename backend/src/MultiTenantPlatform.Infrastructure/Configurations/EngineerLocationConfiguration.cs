using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Infrastructure.Configurations
{
    public class EngineerLocationConfiguration : IEntityTypeConfiguration<EngineerLocation>
    {
        public void Configure(EntityTypeBuilder<EngineerLocation> builder)
        {
            builder.HasKey(x => x.Id);
            builder.Property(x => x.Latitude)
            .HasPrecision(9, 6);

            builder.Property(x => x.Longitude)
                .HasPrecision(9, 6);

            builder.HasIndex(x => new
            {
                x.CompanyId,
                x.EngineerId,
                x.ActionDate
            });
        }
    }
}
