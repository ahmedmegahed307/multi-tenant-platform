using AutoMapper;
using MultiTenantPlatform.Application.DTOs;
using MultiTenantPlatform.Application.IServices;
using MultiTenantPlatform.Domain.Models.Entities;
using MultiTenantPlatform.Domain.UnitOfWork;

namespace MultiTenantPlatform.Application.Services
{
    public class MarketingService : IMarketingService
    {
        private readonly IUnitOfWork _unitOfWork;
        private readonly IMapper _mapper;

        public MarketingService(IUnitOfWork unitOfWork, IMapper mapper)
        {
            _unitOfWork = unitOfWork;
            _mapper = mapper;
        }

        public async Task<ContactUsMessage> CreateContactUsMessageAsync(ContactUsMessageDto contactUsMessageDto)
        {
            var contactUsMessage = _mapper.Map<ContactUsMessage>(contactUsMessageDto);

            await _unitOfWork.MarketingRepository.AddContactUsMessageAsync(contactUsMessage);
            await _unitOfWork.CommitAsync();

            return contactUsMessage;
        }
    }
}
