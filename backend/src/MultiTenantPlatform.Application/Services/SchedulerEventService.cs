using AutoMapper;
using Microsoft.Extensions.Logging;
using MultiTenantPlatform.Application.IServices;
using System.ComponentModel.Design;
using MultiTenantPlatform.Domain.Repositories;
using MultiTenantPlatform.Domain.UnitOfWork;
using MultiTenantPlatform.Domain.Models.Entities;
using MultiTenantPlatform.Domain.Enums;
using MultiTenantPlatform.Application.DTOs;

namespace MultiTenantPlatform.Application.Services
{
    public class SchedulerEventService : Service<SchedulerEvent, SchedulerEventDto>, ISchedulerEventService
    {
        private readonly IUnitOfWork _unitOfWork;
        private readonly IMapper _mapper;
        private readonly IUserService _userService;
        private readonly IJobService _jobService;

        public SchedulerEventService(IUnitOfWork unitOfWork,
                    IUserService userService,
                    IGenericRepository<SchedulerEvent> repository,
                    IMapper mapper,
                    IJobService jobService)
                    : base(unitOfWork, repository, mapper)
                    {
                        _unitOfWork = unitOfWork;
                        _mapper = mapper;
                        _userService = userService;
                        _jobService = jobService;
                    }

        public async Task<IEnumerable<SchedulerDto>> SchedulerData(int companyId)
        {
            var events = await GetSchedulerEventsAsync(companyId);
            var users = await _userService.GetAllAsync(true, companyId);
            var jobs = await GetActiveJobsAsync(companyId);

            var scheduler = new List<SchedulerDto>();

            foreach (var e in events)
            {
                var employees = GetEmployeesForEvent(e, users);
                scheduler.Add(CreateSchedulerDtoForEvent(e, employees));
            }

            foreach (var j in jobs)
            {
                scheduler.Add(CreateSchedulerDtoForJob(j));
            }

            return scheduler;
        }

        public async Task ResizeJobEvent(int jobId, int estimatedDuration)
        {
            var job = await _unitOfWork.JobRepository.GetByIdAsync(jobId);
            job.EstimatedDuration = estimatedDuration;
            await _unitOfWork.CommitAsync();
        }
        private async Task<IEnumerable<SchedulerEvent>> GetSchedulerEventsAsync(int companyId)
        {
            return await _unitOfWork.SchedulerEventRepository.GetAllAsync(true, companyId);
        }

        private async Task<IEnumerable<JobDto>> GetActiveJobsAsync(int companyId)
        {
            return await _jobService.WhereIncluding(
                j => j.CompanyId == companyId && j.IsActive
                && (j.JobStatusId == (int)JobStatusEnum.OPEN || j.JobStatusId == (int)JobStatusEnum.ASSIGNED),
                j => j.LeadEngineer, j => j.JobType, j => j.JobSubType, j => j.JobStatus,
                j => j.Client, j => j.Contact
            );
        }

        private List<EmployeeDto> GetEmployeesForEvent(SchedulerEvent e, IEnumerable<UserDto> users)
        {
            if (string.IsNullOrEmpty(e.EmployeesId))
                return new List<EmployeeDto>();

            var employeeIds = e.EmployeesId.Split(',')
                                           .Select(int.Parse)
                                           .ToArray();

            return users.Where(x => employeeIds.Contains(x.Id))
                        .Select(x => new EmployeeDto { Id = x.Id, Name = $"{x.FirstName} {x.LastName}" })
                        .ToList();
        }

        private SchedulerDto CreateSchedulerDtoForEvent(SchedulerEvent e, List<EmployeeDto> employees)
        {
            return new SchedulerDto
            {
                Event = new SchedulerEventDto
                {
                    Id = e.Id,
                    CompanyId = e.CompanyId,
                    Title = e.Title,
                    StartDate = e.StartDate,
                    EndDate = e.EndDate,
                    Description = e.Description,
                    EventType = e.EventType,
                    Employees = employees
                }
            };
        }

        private SchedulerDto CreateSchedulerDtoForJob(JobDto j)
        {
            return new SchedulerDto
            {
                Job = new SchedulerJobDto
                {
                    Id = j.Id,
                    ExternalId = j.ExternalId,
                    Title = $"Job Id: {j.Id}",
                    StartDate = j.ScheduleDateEnd,
                    EndDate = j.ScheduleDateEnd?.AddMinutes(j.EstimatedDuration ?? 60),
                    ScheduleDateEnd = j.ScheduleDateEnd,
                    Description = j.Description,
                    ClientId = j.ClientId,
                    ClientName = j.Client?.Name,
                    ContactId = j.ContactId,
                    ContactName = j.Contact?.Name ?? "N/A",
                    JobTypeId = j.JobTypeId ?? 0,
                    JobTypeName = j.JobType?.Name ?? "N/A",
                    JobSubTypeId = j.JobSubTypeId ?? 0,
                    JobSubTypeName = j.JobSubType?.Name ?? "N/A",
                    JobStatusId = j.JobStatusId ?? 0,
                    JobStatusName = j.JobStatus?.Status ?? "N/A",
                    LeadEngineerId = j.LeadEngineerId ?? 0,
                    EngineerName = $"{j.LeadEngineer?.FirstName} {j.LeadEngineer?.LastName}" ?? "N/A"
                }
            };
        }

        
    }
}
