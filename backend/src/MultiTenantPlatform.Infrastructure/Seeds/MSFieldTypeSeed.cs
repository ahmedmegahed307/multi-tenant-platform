using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using MultiTenantPlatform.Domain.Models.Entities;


namespace MultiTenantPlatform.Infrastructure.Seeds

{
 

    public class MSFieldTypeSeed : IEntityTypeConfiguration<MSFieldType>
    {
        public MSFieldTypeSeed()
        { }

        public void Configure(EntityTypeBuilder<MSFieldType> builder)
        {
            var createdAt = new DateTimeOffset(
               2026, 1, 1, 0, 0, 0, TimeSpan.Zero);
            builder.HasData(
                      new MSFieldType { Id = 1, Name = "Header", Code = 'H', CreatedAt = createdAt },
                      new MSFieldType { Id = 2, Name = "SubHeader", Code = 'S', CreatedAt = createdAt },
                      new MSFieldType { Id = 3, Name = "Textbox", Code = 'T', CreatedAt = createdAt },
                      new MSFieldType { Id = 4, Name = "Dropdown", Code = 'D', CreatedAt = createdAt },
                      new MSFieldType { Id = 5, Name = "Checkbox", Code = 'C', CreatedAt = createdAt }
                );
        }
    }
}
