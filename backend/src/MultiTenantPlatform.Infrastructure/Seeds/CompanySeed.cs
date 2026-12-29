using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Infrastructure.Seeds


{
    public class CompanySeed : IEntityTypeConfiguration<Company>
    {
        public CompanySeed()
        { }

        public void Configure(EntityTypeBuilder<Company> builder)
        {
            var createdAt = new DateTimeOffset(
                2026, 1, 1, 0, 0, 0, TimeSpan.Zero);
            builder.HasData(
                    new Company { Id = 1, Name = "MultiTenantPlatform", Email = "support@MultiTenantPlatform.com", IsActive = true, CreatedAt = createdAt }
                );
        }
    }
}
