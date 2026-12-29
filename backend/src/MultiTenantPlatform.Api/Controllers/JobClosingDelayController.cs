using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using MultiTenantPlatform.Application.DTOs;
using MultiTenantPlatform.Application.IServices;
using MultiTenantPlatform.Domain.Models.Entities;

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
