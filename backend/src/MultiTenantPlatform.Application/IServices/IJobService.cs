using Microsoft.AspNetCore.Mvc;
using MultiTenantPlatform.Application.DTOs;
using MultiTenantPlatform.Domain.Enums;
using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Application.IServices
{
    public interface IJobService : IService<Job, JobDto>
    {
        Task<Job> AddAsync(JobDto jobDto);
        Task UpdateAsync(JobDto jobDto);
        Task<IEnumerable<JobDto>> GetAllJobsByClientIdAsync(int clientId, int? jobStatusId);
        Task<Job> UpdateJobStatusAsync(int jobId, JobStatusDto dto);
        Task<Job> UpdateJobScheduleDate(int jobId, DateTime? scheduleDateEnd, int? ModifiedByUserId);
        Task<Job> LogJobFromVisitAsync(User currentUser, Job logJob, JobActionSourceEnum source);
        Task<Dictionary<JobStatusEnum, int>> GetJobCountsByStatusAsync(int companyId);
        Task<(int, IReadOnlyList<JobDto>)> GetAllJobsPagedAsync(
            bool isActive,
            int companyId,
            string keyword,
            string statusIds,
            int page,
            int size
        );

        //for export
        Task< IReadOnlyList<JobDto>> GetAllJobsAsync(
          bool isActive,
          int companyId,
          string keyword,
          string statusIds
        );

        //automated jobs
        Task CloseAllOpenJobs();
        Task CreateMultipleJobs(List<JobDto> jobCreateDtos);

        // job details tabs
        Task<JobDto> GetDetails(int jobId, int? companyId);
        Task<JobDto> GetWorkDocketDetails(int jobId);
        Task<JobDto> GetServiceReportDetails(int jobId);
        Task<JobDto> GetSignature(int jobId);
        Task<JobImportResultDto> ImportJobsAsync(Stream stream);
        Task<IReadOnlyList<SLABreachDto>> GetSLABreachMonitorAsync(
    int take = 10);

    }
}
