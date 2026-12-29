using MultiTenantPlatform.Infrastructure;
using MultiTenantPlatform.Domain.Repositories;
using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Infrastructure.Repositories
{
    public class JobAttachmentRepository : Repository<JobAttachment>, IJobAttachmentRepository
    {
        private AppDbContext? AppDbContext => _context as AppDbContext;
        public JobAttachmentRepository(AppDbContext context) : base(context)
        {
        }
    }
}
