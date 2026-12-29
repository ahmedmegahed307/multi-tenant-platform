using AutoMapper;
using MultiTenantPlatform.Application.DTOs;
using MultiTenantPlatform.Application.IServices;
using MultiTenantPlatform.Domain.Models.Entities;
using MultiTenantPlatform.Domain.Repositories;
using MultiTenantPlatform.Domain.UnitOfWork;

namespace MultiTenantPlatform.Application.Services
{

    public class JobStatusService : Service<JobStatus, JobStatusDto>, IJobStatusService
    {
        private readonly IUnitOfWork _unitOfWork;
        public JobStatusService(IUnitOfWork unitOfWork, IGenericRepository<JobStatus> repository, IMapper mapper) : base(unitOfWork, repository, mapper)
        {
        }

        public Task<JobStatus> GetJobStatusByName(string name)
        {
            return _unitOfWork.JobStatusRepository.GetJobStatusByName(name);
        }

    }
}
