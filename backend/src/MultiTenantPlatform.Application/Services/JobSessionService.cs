using AutoMapper;
using MultiTenantPlatform.Application.DTOs;
using MultiTenantPlatform.Application.IServices;
using MultiTenantPlatform.Domain.Models.Entities;
using MultiTenantPlatform.Domain.Repositories;
using MultiTenantPlatform.Domain.UnitOfWork;

namespace MultiTenantPlatform.Application.Services
{
    public class JobSessionService : Service<JobSession, JobSessionDto>, IJobSessionService
    {
        private readonly IUnitOfWork _unitOfWork;
        private readonly IMapper _mapper;

        public JobSessionService(IUnitOfWork unitOfWork, IGenericRepository<JobSession> repository, IMapper mapper) : base(unitOfWork, repository, mapper)
        {
            _unitOfWork = unitOfWork;
            _mapper = mapper;
        }
        public async Task<IEnumerable<JobSessionDto>> GetAllAsync(int jobId)
        {
            var sessions = await _unitOfWork.JobSessionRepository.GetAllAsync(jobId);
            return _mapper.Map<IEnumerable<JobSessionDto>>(sessions);
        }
    }
}
