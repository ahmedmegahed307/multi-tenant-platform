using AutoMapper;
using Microsoft.AspNetCore.Http;
using MultiTenantPlatform.Application.IServices;
using System.Net;
using MultiTenantPlatform.Domain.Repositories;
using MultiTenantPlatform.Domain.UnitOfWork;
using MultiTenantPlatform.Domain.Models.Entities;
using MultiTenantPlatform.Application.DTOs;

namespace MultiTenantPlatform.Application.Services
{
    public class JobAttachmentService : Service<JobAttachment, JobAttachmentDto>, IJobAttachmentService
    {
        private readonly IUnitOfWork _unitOfWork;
        private readonly IBlobService _blobService;
        private readonly IMapper _mapper;
        private readonly IJobService _jobService;
        private readonly IResponseService _responseService;
        public JobAttachmentService(IUnitOfWork unitOfWork, IGenericRepository<JobAttachment> repository, IBlobService blobService, IMapper mapper, IJobService jobService, IResponseService responseService) : base(unitOfWork, repository, mapper)
        {
            _unitOfWork = unitOfWork;
            _blobService = blobService;
            _mapper = mapper;
            _jobService = jobService;
            _responseService = responseService;
        }

        public async Task AddJobAttachmentAsync(int jobId, int userId, List<IFormFile> files)
        {
            var job = await _unitOfWork.JobRepository.GetByIdAsync(jobId);
            if (files == null || !files.Any())
            {
                throw new ArgumentException("No attachments provided.");
            }

            var jobAttachments = new List<JobAttachment>();

            foreach (var dto in files)
            {
                if (files == null)
                {
                    throw new ArgumentException("FileToUpload cannot be null.");
                }

                var fileName = $"{Guid.NewGuid()}_{dto.FileName}";
                var fileUrl = await _blobService.UploadFileAsync( dto.OpenReadStream(), fileName);

                var jobAttachment = new JobAttachment
                {
                    JobId = job.Id,
                    FileName = dto.FileName,
                    FileURL = fileUrl!.AbsoluteUri,
                    FileType = dto.ContentType,
                    Job = job,
                    CreatedByUserId=userId
                };

                jobAttachments.Add(jobAttachment);
            }

            await _unitOfWork.JobAttachmentRepository.AddRangeAsync(jobAttachments);
        }


        public async Task<IEnumerable<JobAttachmentDto>> GetAllAsync(int jobId)
        {
            var jobAttachments = await _unitOfWork.JobAttachmentRepository.Where(x => x.JobId == jobId && x.IsActive,"CreatedByUser");
            return _mapper.Map<IEnumerable<JobAttachmentDto>>(jobAttachments.OrderByDescending(a=>a.Id));
        }   
    }
}
