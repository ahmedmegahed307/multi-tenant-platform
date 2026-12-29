using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Microsoft.EntityFrameworkCore;
using MultiTenantPlatform.Domain.Models.Entities;


namespace MultiTenantPlatform.Infrastructure.Seeds
{
    public class JobStatusSeed : IEntityTypeConfiguration<JobStatus>
    {
        public JobStatusSeed()
        { }

        public void Configure(EntityTypeBuilder<JobStatus> builder)
        {
            builder.HasData(
                      new JobStatus { Id = 1, Status = "Assigned", StatusCode = 'A'},
                      new JobStatus { Id = 2, Status = "Closed", StatusCode = 'F' },
                      new JobStatus { Id = 3, Status = "Open", StatusCode = 'O' },
                      new JobStatus { Id = 4, Status = "Pending", StatusCode = 'P'},
                      new JobStatus { Id = 5, Status = "Resolved", StatusCode = 'R' },
                      new JobStatus { Id = 6, Status = "Cancelled", StatusCode = 'X' }
                );
        }
    }
}
