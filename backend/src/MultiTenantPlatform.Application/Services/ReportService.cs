using AutoMapper;
using MultiTenantPlatform.Application.DTOs;
using MultiTenantPlatform.Application.IServices;
using MultiTenantPlatform.Domain.Repositories;

namespace MultiTenantPlatform.Application.Services
{
    public class ReportService : IReportService
    {
        private readonly IReportRepository _reportRepository;
        private readonly IJobSessionService _jobSessionService;
        private readonly IMapper _mapper;


        public ReportService(IReportRepository reportRepository, IJobSessionService jobSessionService, IMapper mapper)
        {
            _reportRepository = reportRepository;
            _jobSessionService = jobSessionService;
            _mapper = mapper;

        }
        public async Task<IEnumerable<JobQueryResultDto>> GetJobQueryReportData(JobQueryFilterDto dto)
        {
            var jobs = await _reportRepository.GetJobQueryReportData(
                dto.DateFrom,
                dto.DateTo,
                dto.JobTypeId,
                dto.JobSubTypeId,
                dto.JobStatusId,
                dto.JobPriorityId,
                dto.ClientId,
                dto.CompanyId);
            return _mapper.Map<IEnumerable<JobQueryResultDto>>(jobs);
        }


        #region TimeSheetStart
        public async Task<IEnumerable<object>> GetTimeSheetReportData(TimeSheetFilterDto dto)
        {
            var filterData = await _reportRepository.GetTimeSheetReportData(
                                                                   dto.CompanyId,
                                                                   dto.DateFrom,
                                                                    dto.DateTo,
                                                                    dto.EngineersId);


            return filterData;

        }
        #endregion TimeSheetEnd




    }
}
