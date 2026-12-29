using AutoMapper;
using MultiTenantPlatform.Application.DTOs;
using MultiTenantPlatform.Application.IServices;
using MultiTenantPlatform.Domain.Models.Entities;
using MultiTenantPlatform.Domain.Repositories;
using MultiTenantPlatform.Domain.UnitOfWork;

namespace MultiTenantPlatform.Application.Services
{
    public class JobSubTypeService : Service<JobSubType, JobSubTypeDto>, IJobSubTypeService
    {
        private readonly IUnitOfWork _unitOfWork;
        private readonly IMapper _mapper;

        public JobSubTypeService(IUnitOfWork unitOfWork, IGenericRepository<JobSubType> repository, IMapper mapper)
            : base(unitOfWork, repository, mapper)
        {
            _unitOfWork = unitOfWork ?? throw new ArgumentNullException(nameof(unitOfWork), "UnitOfWork cannot be null.");
            _mapper = mapper ?? throw new ArgumentNullException(nameof(mapper), "Mapper cannot be null.");
        }

        public async Task<IEnumerable<JobSubTypeDto>> GetAllByJobTypeId(int typeId)
        {
            if (typeId <= 0)
                throw new ArgumentOutOfRangeException(nameof(typeId), "TypeId must be greater than 0.");

            try
            {
                var subtypes = await Where(js => js.JobTypeId == typeId);
                return _mapper.Map<IEnumerable<JobSubTypeDto>>(subtypes);
            }
            catch (Exception ex)
            {
                throw new InvalidOperationException("An error occurred while retrieving job subtypes by job type ID.", ex);
            }
        }

        public async Task<JobSubType> GetByName(string name, int companyId)
        {
            if (string.IsNullOrWhiteSpace(name))
                throw new ArgumentException("Name cannot be null or whitespace.", nameof(name));

            if (companyId <= 0)
                throw new ArgumentOutOfRangeException(nameof(companyId), "CompanyId must be greater than 0.");

            try
            {
                return await _unitOfWork.JobSubTypeRepository.GetByName(name, companyId);
            }
            catch (Exception ex)
            {

                throw new InvalidOperationException("An error occurred while retrieving job subtype by name.", ex);
            }
        }
    }
}
