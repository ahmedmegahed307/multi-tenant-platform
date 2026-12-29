using Microsoft.AspNetCore.Mvc;
using MultiTenantPlatform.Application.DTOs;
using MultiTenantPlatform.Application.IServices;
using System.Net;

namespace MultiTenantPlatform.Application.Services
{
    public class ResponseService : IResponseService
    {
        public IActionResult CreateResponse(HttpStatusCode code, object? result = null, object? message = null)
        {
            var statusCode = code;
            var responseData = new ResponseDataDto
            {
                Code = code,
                Status = statusCode.ToString(),
                Data = result,
                Message = message
            };

            return new ObjectResult(responseData) { StatusCode = (int)statusCode };
        }
    }
}
