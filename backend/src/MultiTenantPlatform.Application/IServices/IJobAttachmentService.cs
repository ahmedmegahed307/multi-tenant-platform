using Microsoft.AspNetCore.Http;
using MultiTenantPlatform.Application.DTOs;
using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Application.IServices
{
    public interface IJobAttachmentService : IService<JobAttachment, JobAttachmentDto> 
    {
       Task  AddJobAttachmentAsync(int jobId,int userId, List<IFormFile> files);
        Task<IEnumerable<JobAttachmentDto>> GetAllAsync(int jobId);

    }
}
