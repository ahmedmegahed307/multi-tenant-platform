using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using System.Text.Json;
using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Infrastructure.Configurations
{
    public class JobConfiguration : IEntityTypeConfiguration<Job>
    {
        public void Configure(EntityTypeBuilder<Job> builder)
        {
            builder.ToTable("Jobs");

            // Preserve the existing CompanyId index.
            builder.HasIndex(j => j.CompanyId)
                .HasDatabaseName("IX_Job_CompanyId")
                .IsUnique(false)
                .HasFilter(null);

            builder.HasOne(j => j.CreatedByUser)
                   .WithMany()
                   .HasForeignKey(j => j.CreatedByUserId)
                   .OnDelete(DeleteBehavior.Restrict);

            builder.Property(j => j.LinkedJobIds)
                .HasConversion(
                    v => JsonSerializer.Serialize(
                        v, (JsonSerializerOptions?)null),

                    v => string.IsNullOrWhiteSpace(v)
                        ? new List<int>()
                        : JsonSerializer.Deserialize<List<int>>(
                            v, (JsonSerializerOptions?)null
                          ) ?? new List<int>()
                )
                .HasDefaultValue(new List<int>());
        }
    }
}