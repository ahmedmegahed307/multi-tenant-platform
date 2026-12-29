using AutoMapper;
using MultiTenantPlatform.Application.DTOs;
using MultiTenantPlatform.Application.IServices;
using MultiTenantPlatform.Domain.Models.Entities;
using MultiTenantPlatform.Domain.Repositories;
using MultiTenantPlatform.Domain.UnitOfWork;

namespace MultiTenantPlatform.Application.Services
{
    public class AddressService : Service<Address, AddressDto>, IAddressService
    {
        public AddressService(IUnitOfWork unitOfWork, IGenericRepository<Address> repository, IMapper mapper) : base(unitOfWork, repository, mapper)
        {
        }
    }
}
