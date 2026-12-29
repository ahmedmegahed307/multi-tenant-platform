using Microsoft.AspNetCore.Mvc;
using System.Net;


namespace MultiTenantPlatform.Application.IServices
{
    public interface IResponseService
    {
        IActionResult CreateResponse(HttpStatusCode code, object? result = null, object? message = null);

    }
}
