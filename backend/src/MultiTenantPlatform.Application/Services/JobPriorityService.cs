using AutoMapper;
using MultiTenantPlatform.Application.DTOs;
using MultiTenantPlatform.Application.IServices;
using MultiTenantPlatform.Domain.Models.Entities;
using MultiTenantPlatform.Domain.Repositories;
using MultiTenantPlatform.Domain.UnitOfWork;

namespace MultiTenantPlatform.Application.Services
{
    public class JobPriorityService : Service<JobPriority, JobPriorityDto>, IJobPriorityService
    {
        private readonly IUnitOfWork _unitOfWork;
        public JobPriorityService(IUnitOfWork unitOfWork, IGenericRepository<JobPriority> repository, IMapper mapper) : base(unitOfWork, repository, mapper)
        {
            _unitOfWork = unitOfWork;
        }

        public Task<JobPriority> GetJobPriorityByName(string name)
        {
            return _unitOfWork.JobPriorityRepository.GetJobPriorityByName(name);
        }
    }
}
