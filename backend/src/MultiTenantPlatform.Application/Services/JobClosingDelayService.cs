using AutoMapper;
using MultiTenantPlatform.Application.IServices;
using MultiTenantPlatform.Domain.Models.Entities;
using MultiTenantPlatform.Domain.Repositories;
using MultiTenantPlatform.Domain.UnitOfWork;
using MultiTenantPlatform.Shared.DTOs;

namespace MultiTenantPlatform.Application.Services
{
   

    public class JobClosingDelayService : Service<JobClosingDelay, JobClosingDelayDto>, IJobClosingDelayService
    {
        public JobClosingDelayService(IUnitOfWork unitOfWork, IGenericRepository<JobClosingDelay> repository, IMapper mapper) : base(unitOfWork, repository, mapper)
        {
        }
    }
}
