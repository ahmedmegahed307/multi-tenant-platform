using AutoMapper;
using MultiTenantPlatform.Domain.Repositories;
using MultiTenantPlatform.Domain.UnitOfWork;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using MultiTenantPlatform.Application.IServices;
using MultiTenantPlatform.Domain.Models.Entities;
using MultiTenantPlatform.Application.DTOs;

namespace MultiTenantPlatform.Application.Services
{
    public class NotificationService : Service<Notification, NotificationDto>, INotificationService
    {
        private readonly IUnitOfWork _unitOfWork;
        private readonly IMapper _mapper;

        public NotificationService(IUnitOfWork unitOfWork, IGenericRepository<Notification> repository, IMapper mapper)
            : base(unitOfWork, repository, mapper)
        {
            _unitOfWork = unitOfWork;
            _mapper = mapper;
        }

        public async Task<IEnumerable<NotificationDto>> GetAllAsync(int? tenantId = null, bool? seen = false)
        {
            if (tenantId.HasValue && tenantId <= 0)
                throw new ArgumentException("Invalid tenantId value.", nameof(tenantId));

            var notifications = await _unitOfWork.NotificationRepository.GetAllAsync(tenantId, seen);

            var data = notifications?.Select(notification => new NotificationDto
            {
                Id = notification.Id,
                Message = notification.Message,
                UserFullName = notification.CreatedByUser != null
                    ? notification.CreatedByUser.FirstName + " " + notification.CreatedByUser.LastName
                    : "Unknown User",
                TenantId = notification.TenantId,
                CreatedAt = notification.CreatedAt,
            }).OrderByDescending(a => a.Id);

            return data;
        }

        public async Task MarkAsRead(List<int> notificationIds)
        {
            if (notificationIds == null || !notificationIds.Any())
                throw new ArgumentException("Notification IDs list cannot be null or empty.", nameof(notificationIds));

            await _unitOfWork.NotificationRepository.MarkAsRead(notificationIds);
        }

        public async Task DeleteBulk(List<int> notificationIds)
        {
            if (notificationIds == null || !notificationIds.Any())
                throw new ArgumentException("Notification IDs list cannot be null or empty.", nameof(notificationIds));

            await _unitOfWork.NotificationRepository.DeleteBulk(notificationIds);
        }
    }
}
