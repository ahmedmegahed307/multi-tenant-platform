using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using MultiTenantPlatform.Application.DTOs;
using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Application.IServices
{
    public interface INotificationService : IService<Notification, NotificationDto>
    {
        Task DeleteBulk(List<int> notificationIds);
        Task<IEnumerable<NotificationDto>> GetAllAsync(int? companyId = null, bool? seen = false);
        Task MarkAsRead(List<int> notificationIds);
    }
}
