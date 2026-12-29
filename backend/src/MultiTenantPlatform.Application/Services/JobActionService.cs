using AutoMapper;
using MultiTenantPlatform.Application.DTOs;
using MultiTenantPlatform.Application.IServices;
using MultiTenantPlatform.Domain.Models.Entities;
using MultiTenantPlatform.Domain.Repositories;

namespace MultiTenantPlatform.Application.Services
{
    public class JobActionService : IJobActionService
    {
        private readonly IJobActionRepository _jobActionRepository;
        private readonly IMapper _mapper;

        public JobActionService(IJobActionRepository jobActionRepository, IMapper mapper)
        {
            _jobActionRepository = jobActionRepository;
            _mapper = mapper;
        }

        public async Task AddAsync(JobActionDto dto)
        {
            if (dto == null)
            {
                throw new ArgumentNullException(nameof(dto), "JobActionDto cannot be null.");
            }

            try
            {
                var jobAction = _mapper.Map<JobAction>(dto);
                await _jobActionRepository.AddAsync(jobAction);
            }
            catch (Exception ex)
            {
                
                throw new InvalidOperationException("An error occurred while adding a job action.", ex);
            }
        }

        public async Task<IEnumerable<JobActionDto>> GetAllAsync(int jobId)
        {
            if (jobId <= 0)
            {
                throw new ArgumentOutOfRangeException(nameof(jobId), "JobId must be greater than 0.");
            }

            try
            {
                var data = await _jobActionRepository.GetAllAsync(jobId:jobId,companyId:null);
                return _mapper.Map<IEnumerable<JobActionDto>>(data);
            }
            catch (Exception ex)
            {
               
                throw new InvalidOperationException("An error occurred while retrieving job actions.", ex);
            }
        }
    }
}
