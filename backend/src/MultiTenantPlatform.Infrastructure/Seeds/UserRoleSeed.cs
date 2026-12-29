using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Infrastructure.Seeds



{
    public class UserRoleSeed : IEntityTypeConfiguration<UserRole>
    {
        public UserRoleSeed()
        { }

        public void Configure(EntityTypeBuilder<UserRole> builder)
        {
            var createdAt = new DateTimeOffset(
               2026, 1, 1, 0, 0, 0, TimeSpan.Zero);
            builder.HasData(
               new UserRole { Id = 1, Role = "Admin", CreatedAt = createdAt },
                new UserRole { Id = 2, Role = "Engineer", CreatedAt = createdAt },
                new UserRole { Id = 3, Role = "Client", CreatedAt = createdAt }
                );
        }
    }
}
