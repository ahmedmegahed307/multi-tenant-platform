using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using MultiTenantPlatform.Application.IServices;
using MultiTenantPlatform.Domain.Models.Entities;
using MultiTenantPlatform.Shared.DTOs;

namespace MultiTenantPlatform.API.Controllers
{

    public class JobClosingDelayController : BaseController<JobClosingDelay, JobClosingDelayDto>
    {

        public JobClosingDelayController(IJobClosingDelayService jobClosingDelayService, IResponseService responseService)
            : base(jobClosingDelayService, responseService)
        {
        }
    }
}
