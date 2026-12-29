using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Domain.Repositories
{
    public interface INotificationRepository : IGenericRepository<Notification>
    {
        Task DeleteBulk(List<int> notificationIds);
        Task<IEnumerable<Notification>> GetAllAsync(int? companyId = null, bool? seen = false);
        Task MarkAsRead(List<int> notificationIds);
    }
}
