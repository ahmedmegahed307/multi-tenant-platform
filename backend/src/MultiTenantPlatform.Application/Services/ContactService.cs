using MultiTenantPlatform.Domain.UnitOfWork;
using MultiTenantPlatform.Domain.Repositories;
using AutoMapper;
using MultiTenantPlatform.Application.IServices;
using MultiTenantPlatform.Domain.Models.Entities;
using MultiTenantPlatform.Application.DTOs;

namespace MultiTenantPlatform.Application.Services
{
    public class ContactService : Service<Contact, ContactDto>, IContactService
    {
        private readonly IUnitOfWork _unitOfWork;
        private readonly IMapper _mapper;

        public ContactService(IUnitOfWork unitOfWork, IGenericRepository<Contact> repository, IMapper mapper)
            : base(unitOfWork, repository, mapper)
        {
            _unitOfWork = unitOfWork;
            _mapper = mapper;
        }

        public async Task<IEnumerable<ContactDto>> GetAllByClientId(int clientId, int companyId)
        {
            if (clientId <= 0)
            {
                throw new ArgumentOutOfRangeException(nameof(clientId), "ClientId must be greater than 0.");
            }

            

            try
            {
                var contacts = await _unitOfWork.ContactRepository.GetAllContactsByClientId(clientId, companyId);
                return _mapper.Map<IEnumerable<ContactDto>>(contacts);
            }
            catch (Exception ex)
            {
                throw new InvalidOperationException("An error occurred while retrieving contacts.", ex);
            }
        }
    }
}
