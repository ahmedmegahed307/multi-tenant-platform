using AutoMapper;
using MultiTenantPlatform.Application.IServices;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using MultiTenantPlatform.Domain.Repositories;
using MultiTenantPlatform.Domain.UnitOfWork;
using MultiTenantPlatform.Domain.Models.Entities;
using MultiTenantPlatform.Application.DTOs;

namespace MultiTenantPlatform.Application.Services
{
   
    public class SLAService : Service<SLA, SLADto>, ISLAService
    {
        public SLAService(IUnitOfWork unitOfWork, IGenericRepository<SLA> repository, IMapper mapper) : base(unitOfWork, repository, mapper)
        {
        }
    }
}
