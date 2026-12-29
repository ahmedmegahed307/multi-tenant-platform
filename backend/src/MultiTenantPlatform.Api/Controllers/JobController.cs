using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Net;
using System.Security.Claims;
using MultiTenantPlatform.Application.IServices;
using MultiTenantPlatform.Shared.DTOs;
using MultiTenantPlatform.Shared.Entities.CurrentUser;
using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.API.Controllers
{
    public class JobController : BaseController<Job, JobDto>
    {
        private readonly IJobService _jobService;
        private readonly IJobIssueService _issueService;
        private readonly IPartService _partService;
        private readonly IJobSessionService _jobSessionService;
        private readonly IBlobService _blobService;
        private readonly IJobAttachmentService _jobAttachmentService;
        private readonly IJobMSService _jobMSService;
        private readonly IMSJobSubtypeService _msJobSubtypeService;
        private readonly IJobSubTypeService _jobSubtypeService;
        private readonly IMSAssetTypeService _msAssetTypeService;
        private readonly IResponseService _responseService;
        private readonly ICurrentUserService _currentUserService;

        public JobController(IJobService jobService,
            IJobIssueService issueService,
            IPartService partService,
            IJobSessionService jobSessionService,
            IBlobService blobService,
            IJobAttachmentService jobAttachmentService,
            IJobMSService jobMSService
            , IMSJobSubtypeService msJobSubtypeService,
            IJobSubTypeService jobSubtypeService,
            IMSAssetTypeService msAssetTypeService
            , IResponseService responseService,
            ICurrentUserService currentUserService)
            : base(jobService, responseService)
        {
            _jobService = jobService;
            _issueService = issueService;
            _partService = partService;
            _jobSessionService = jobSessionService;
            _blobService = blobService;
            _jobAttachmentService = jobAttachmentService;
            _jobMSService = jobMSService;
            _msJobSubtypeService = msJobSubtypeService;
            _jobSubtypeService = jobSubtypeService;
            _msAssetTypeService = msAssetTypeService;
            _responseService = responseService;
            _currentUserService = currentUserService;
        }

        [HttpPost("Create")]
        [Consumes("multipart/form-data")]
        [ProducesResponseType(StatusCodes.Status403Forbidden)]
        [ProducesResponseType(StatusCodes.Status401Unauthorized)]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status201Created)]
        public override async Task<IActionResult> Create([FromForm] JobDto jobCreateDto)
        {
            var createdJob = await _jobService.AddAsync(jobCreateDto);
            var responseDataDto = new ResponseDataDto
            {
                Code = HttpStatusCode.Created,
                Data = createdJob,
                Message = "Successful"
            };

            return CreatedAtAction(nameof(GetById), new { id = createdJob.Id }, responseDataDto);
        }
        
        public override async Task<IActionResult> Update(int id, [FromBody] JobDto dto)
        {
            await _jobService.UpdateAsync(dto);
            return Execute(new ResponseDataDto
            {
                Code = HttpStatusCode.NoContent,
                Message = "Successful"
            });
        }

        [HttpGet("GetAll")]
        [ProducesResponseType(StatusCodes.Status403Forbidden)]
        [ProducesResponseType(StatusCodes.Status401Unauthorized)]
        [ProducesResponseType(StatusCodes.Status200OK)]
        public override async Task<IActionResult> GetAll(bool? isActive = null, int? companyId = null)
        {
            var  data = await _jobService.GetAllAsync(isActive, companyId, "LeadEngineer,JobStatus,JobPriority,Client,JobType,JobSubType");
            return Execute(new ResponseDataDto
            {
                Code = HttpStatusCode.OK,
                Data = data,
                Message = "Successful"
            });

        }
        
        [HttpGet("{companyId:int}/GetAll/Paged")]
        [ProducesResponseType(StatusCodes.Status403Forbidden)]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status401Unauthorized)]
        public async Task<IActionResult> GetAllPaged(
            [FromRoute] int companyId,
            [FromQuery] bool isActive = false, 
            [FromQuery] string keyword = "",
            [FromQuery] string statusIds = "",
            [FromQuery] int page = 1,
            [FromQuery] int size = 20)
        {
            
            var data = await _jobService.GetAllJobsPagedAsync(
                isActive,
                companyId,
                keyword,
                statusIds,
                page,
                size
            );

            var pagedData = new PagedListResponse<JobDto>
            {
                Size = size,
                Page = page,
                Count = data.Item1,
                ListItems = data.Item2.ToList()
            };
            
            var response = new ResponseDataDto
            {
                Code = HttpStatusCode.OK,
                Data = pagedData,
                Message = "Successful"
            };

            return Execute(response);
        }

        //for export
        [HttpGet("{companyId:int}/GetAll")]
        [ProducesResponseType(StatusCodes.Status403Forbidden)]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status401Unauthorized)]
        public async Task<IActionResult> GetAll(
               [FromRoute] int companyId,
               [FromQuery] bool isActive = false,
               [FromQuery] string keyword = "",
               [FromQuery] string statusIds = ""
              )
        {

            var data = await _jobService.GetAllJobsAsync(
                isActive,
                companyId,
                keyword,
                statusIds
                
            );

            var response = new ResponseDataDto
            {
                Code = HttpStatusCode.OK,
                Data = data,
                Message = "Successful"
            };

            return Execute(response);
        }
        [HttpGet("{jobId}/Details")]       
        [ProducesResponseType(StatusCodes.Status200OK)]
        public async Task<IActionResult> GetJobDetails(int jobId)
        {
            var currentUser = _currentUserService.GetCurrentUser();
            var data = await _jobService.GetDetails(jobId,currentUser.CompanyId);
            return Execute(new ResponseDataDto
            {
                Code = HttpStatusCode.OK,
                Success = true,
                Data = data,
                Message = "Successful"
            });
        }
        [HttpGet("{jobId}/WorkDocket")]
        [ProducesResponseType(StatusCodes.Status200OK)]
        public async Task<IActionResult> GetWorkDocketDetails(int jobId)
        {
            var data = await _jobService.GetWorkDocketDetails(jobId);
            return Execute(new ResponseDataDto
            {
                Code = HttpStatusCode.OK,
                Success = true,
                Data = data,
                Message = "Successful"
            });
        }

        [HttpGet("{jobId}/ServiceReport")]
        [ProducesResponseType(StatusCodes.Status200OK)]
        public async Task<IActionResult> GetServiceReportDetails(int jobId)
        {
            var data = await _jobService.GetServiceReportDetails(jobId);
            return Execute(new ResponseDataDto
            {
                Code = HttpStatusCode.OK,
                Success = true,
                Data = data,
                Message = "Successful"
            });
        }

        [HttpGet("GetJobCountsByStatus")]
        [ProducesResponseType(StatusCodes.Status200OK)]
        public async Task<IActionResult> GetJobCountsByStatus(bool isActive, int companyId)
        {
            var jobCounts = await _jobService.GetJobCountsByStatusAsync(companyId);
            return Execute(new ResponseDataDto
            {
                Code = HttpStatusCode.OK,
                Data = jobCounts,
                Message = "Successful"
            });
        }


        [HttpPut("{jobId}/UpdateJobStatus")]
        [ProducesResponseType(StatusCodes.Status204NoContent)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        public async Task<IActionResult> UpdateJobStatus(int jobId, [FromBody] JobStatusDto dto)
        {
                await _jobService.UpdateJobStatusAsync(jobId, dto);

                return Execute(new ResponseDataDto
                {
                    Success = true,
                    Code = HttpStatusCode.NoContent,
                    Message = "Successful",
                });
        }

        [HttpPut("{jobId}/UpdateJobScheduleDate")]
        [ProducesResponseType(StatusCodes.Status204NoContent)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        public async Task<IActionResult> UpdateJobScheduleDate(int jobId, [FromBody] JobDto jobdto)
        {
                await _jobService.UpdateJobScheduleDate(jobId, jobdto.ScheduleDateEnd,jobdto.ModifiedByUserId);
                return Execute(new ResponseDataDto
                {
                    Code = HttpStatusCode.NoContent,
                    Data = null,
                });
        }


        [HttpPost("ImportExcel")]
        [Consumes("multipart/form-data")]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        public async Task<IActionResult> ImportExcel(IFormFile file)
        {
            if (file == null || file.Length == 0)
            {
                return BadRequest("Please upload an Excel file.");
            }

            var extension = Path.GetExtension(file.FileName)
                .ToLowerInvariant();

            if (extension != ".xlsx")
            {
                return BadRequest("Only .xlsx files are supported.");
            }

            using var stream = file.OpenReadStream();

            var result = await _jobService.ImportJobsAsync(stream);

            return Execute(new ResponseDataDto
            {
                Code = HttpStatusCode.OK,
                Data = result,
                Message = "Jobs imported successfully"
            });
        }

        [HttpGet("SLABreachMonitor")]
        public async Task<IActionResult> GetSLABreachMonitor(
          [FromQuery] int take = 10)
        {
            var result = await _jobService.GetSLABreachMonitorAsync(take);

            return Ok(result);
        }
    }
}
