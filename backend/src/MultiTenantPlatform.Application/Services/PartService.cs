using AutoMapper;
using MultiTenantPlatform.Application.DTOs;
using MultiTenantPlatform.Application.IServices;
using MultiTenantPlatform.Domain.Models.Entities;
using MultiTenantPlatform.Domain.Repositories;
using MultiTenantPlatform.Domain.UnitOfWork;

namespace MultiTenantPlatform.Application.Services
{

    public class PartService : Service<JobPart, JobPartDto>, IPartService
    {
        private readonly IUnitOfWork _unitOfWork;
        private readonly IMapper _mapper;
        public PartService(IUnitOfWork unitOfWork, IGenericRepository<JobPart> repository, IMapper mapper) : base(unitOfWork, repository, mapper)
        {
            _unitOfWork = unitOfWork;
            _mapper = mapper;
        }
        public async Task<IEnumerable<JobPartDto>> GetAllAsync(int jobId)
        {
            var issues = await _unitOfWork.PartRepository.GetAllAsync(jobId);
            return _mapper.Map<IEnumerable<JobPartDto>>(issues);
        }
    }
}
