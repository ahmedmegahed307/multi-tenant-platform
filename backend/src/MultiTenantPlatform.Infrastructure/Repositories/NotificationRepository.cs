using MultiTenantPlatform.Domain.Repositories;
using Microsoft.EntityFrameworkCore;
using MultiTenantPlatform.Infrastructure;
using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Infrastructure.Repositories
{
    public class NotificationRepository : Repository<Notification>, INotificationRepository
    {
        private AppDbContext? AppDbContext => _context as AppDbContext;
        public NotificationRepository(AppDbContext context) : base(context)
        {
        }

        public async Task<IEnumerable<Notification>> GetAllAsync(int? companyId = null, bool? seen = false)
        {
            var notifications = await AppDbContext!.Notifications
                .Where(a => a.CompanyId == companyId && a.IsDeleted == false
                    && (a.Seen.HasValue && a.Seen == seen || !a.Seen.HasValue && seen == false))
                .Include(a => a.CreatedByUser)
                .ToListAsync();

            return notifications;
        }

        public async Task MarkAsRead(List<int> notificationIds)
        {
            foreach (int notificationId in notificationIds)
            {
                var notification = await GetByIdAsync(notificationId);
                if (notification != null)
                {
                    notification.Seen = true;
                    AppDbContext!.Notifications.Update(notification);
                    AppDbContext!.SaveChanges();
                }
            }
        }

        public async Task DeleteBulk(List<int> notificationIds)
        {
            foreach (int notificationId in notificationIds)
            {
                var notification = await GetByIdAsync(notificationId);
                if (notification != null)
                {
                    notification.IsDeleted = true;
                    notification.IsActive = false;
                    AppDbContext!.Notifications.Update(notification);
                    AppDbContext!.SaveChanges();
                }
            }
        }
    }
}
