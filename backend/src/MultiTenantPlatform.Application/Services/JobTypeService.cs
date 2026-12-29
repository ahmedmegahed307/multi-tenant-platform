using AutoMapper;
using MultiTenantPlatform.Application.DTOs;
using MultiTenantPlatform.Application.IServices;
using MultiTenantPlatform.Domain.Models.Entities;
using MultiTenantPlatform.Domain.Repositories;
using MultiTenantPlatform.Domain.UnitOfWork;

namespace MultiTenantPlatform.Application.Services
{
    public class JobTypeService : Service<JobType, JobTypeDto>, IJobTypeService
    {
        private readonly IUnitOfWork _unitOfWork;
        private readonly IMapper _mapper;
        public JobTypeService(IUnitOfWork unitOfWork, IGenericRepository<JobType> repository, IMapper mapper) : base(unitOfWork, repository, mapper)
        {
            _unitOfWork = unitOfWork;
            _mapper = mapper;
        }

        public Task<JobType> GetByName(string name, int companyId)
        {

            if (string.IsNullOrWhiteSpace(name))
                throw new ArgumentException("Name cannot be null or whitespace.", nameof(name));

            if (companyId <= 0)
                throw new ArgumentOutOfRangeException(nameof(companyId), "CompanyId must be greater than 0.");

            try
            {
                return _unitOfWork.JobTypeRepository.GetByName(name, companyId);
            }
            catch (Exception ex)
            {

                throw new InvalidOperationException("An error occurred while retrieving job type by name.", ex);
            }
        }

    }
}
