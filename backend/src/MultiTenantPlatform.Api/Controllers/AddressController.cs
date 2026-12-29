using MultiTenantPlatform.Application.IServices;
using MultiTenantPlatform.Domain.Models.Entities;
using MultiTenantPlatform.Shared.DTOs;

namespace MultiTenantPlatform.API.Controllers
{
    public class AddressController : BaseController<Address, AddressDto>
    {
        public AddressController(IAddressService addressService, IResponseService responsiveService)
            : base(addressService, responsiveService)
        {
        }
    }
}
