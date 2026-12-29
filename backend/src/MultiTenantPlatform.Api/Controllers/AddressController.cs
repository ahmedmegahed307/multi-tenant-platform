using MultiTenantPlatform.Application.DTOs;
using MultiTenantPlatform.Application.IServices;
using MultiTenantPlatform.Domain.Models.Entities;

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
