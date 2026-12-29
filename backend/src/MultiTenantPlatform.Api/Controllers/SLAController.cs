using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using MultiTenantPlatform.Application.DTOs;
using MultiTenantPlatform.Application.IServices;
using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.API.Controllers
{
  

     public class SLAController : BaseController<SLA, SLADto>
    {
        public SLAController(ISLAService slaService, IResponseService responsiveService)
            : base(slaService, responsiveService)
        {
        }
    }
}
