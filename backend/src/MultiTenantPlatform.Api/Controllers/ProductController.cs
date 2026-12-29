using Microsoft.AspNetCore.Mvc;
using System.Net;
using MultiTenantPlatform.Application.IServices;

using MultiTenantPlatform.Domain.Models.Entities;
using MultiTenantPlatform.Application.DTOs;

namespace MultiTenantPlatform.API.Controllers
{

    public class ProductController : BaseController<Product, ProductDto>
    {
        private readonly IProductService _productService;


        public ProductController(IProductService productService, IResponseService responseService)
            : base(productService, responseService)
        {
            _productService = productService;

        }

        [HttpPost]
        [ProducesResponseType(StatusCodes.Status403Forbidden)]
        [ProducesResponseType(StatusCodes.Status401Unauthorized)]
        [ProducesResponseType(StatusCodes.Status200OK)]
        public override async Task<IActionResult> Create(ProductDto dto)
        {
            bool res = await _productService.AddProduct(dto);

            return Execute(new ResponseDataDto
            {
                Code = HttpStatusCode.OK,
                Data = res,
                Message = "Successful"
            });
        }


    }
}
