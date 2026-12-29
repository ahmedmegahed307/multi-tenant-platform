using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using MultiTenantPlatform.Application.DTOs;
using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Application.IServices
{
    public interface IPartService : IService<JobPart, JobPartDto>
    {
        Task<IEnumerable<JobPartDto>> GetAllAsync(int jobId);
    }
}
