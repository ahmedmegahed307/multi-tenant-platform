using AutoMapper;
using MultiTenantPlatform.Application.DTOs;
using MultiTenantPlatform.Application.IServices;
using MultiTenantPlatform.Domain.Models.Entities;
using MultiTenantPlatform.Domain.Repositories;
using MultiTenantPlatform.Domain.UnitOfWork;

namespace MultiTenantPlatform.Application.Services
{
    public class JobMSService : Service<JobMS, JobMSDto>, IJobMSService
    {
        private readonly IUnitOfWork _unitOfWork;
        private readonly IMapper _mapper;
        private readonly IMSAssetTypeService _msAssetTypeService;

        private readonly IMSJobSubtypeService _msJobSubtypeService;
        public JobMSService(IUnitOfWork unitOfWork, IGenericRepository<JobMS> repository, IMapper mapper, IMSAssetTypeService msAssetTypeService, IMSJobSubtypeService msJobSubtypeService) : base(unitOfWork, repository, mapper)
        {
            _unitOfWork = unitOfWork;
            _mapper = mapper;
            _msAssetTypeService = msAssetTypeService;
            _msJobSubtypeService = msJobSubtypeService;
        }
        public async Task<bool> IsAlreadyCreated(
    int maintenanceSheetId,
    int jobId,
    int? assetId = null)
        {
            return await _unitOfWork.JobMSRepsitory.ExistsAsync(
                x => x.MaintenanceSheetId == maintenanceSheetId
                  && x.JobId == jobId
                  && x.AssetId == assetId
                  && x.IsActive
                  && !x.IsDeleted);
        }

        public async Task RemoveUnusedAssetSheetsAsync(
    int jobId,
    int companyId)
        {
            var job = await _unitOfWork.JobRepository
                .GetByIdAsync(
                    jobId,
                    "JobIssues.JobIssueAssets",
                    companyId);

            if (job == null || job.IsDeleted)
            {
                throw new ArgumentException("Job not found.");
            }

            // Get all assets associated with active job issues.
            var activeAssetIds = job.JobIssues
                .Where(i => i.IsActive && !i.IsDeleted)
                .SelectMany(i => i.JobIssueAssets)
                .Where(a => a.IsActive && !a.IsDeleted)
                .Select(a => a.AssetId)
                .ToHashSet();

            // Get only asset-specific maintenance sheets.
            var assetSheets = await _unitOfWork.JobMSRepsitory.Where(
                x => x.JobId == jobId
                  && x.CompanyId == companyId
                  && x.AssetId != null
                  && x.IsActive
                  && !x.IsDeleted,
                "MSDatas");

            foreach (var sheet in assetSheets)
            {
                // Keep the sheet if another issue still uses the asset.
                if (activeAssetIds.Contains(sheet.AssetId.Value))
                    continue;

                // Preserve sheets containing existing work.
                if (sheet.IsCompleted == true || sheet.MSDatas.Any())
                    continue;

                // Soft-delete unused and empty maintenance sheets.
                sheet.IsActive = false;
                sheet.IsDeleted = true;
            }

            await _unitOfWork.CommitAsync();
        }

        public async Task AddMaintenanceSheets(JobIssue createdIssue, Job createdJob, JobSubType? jobSubType)
        {
            var issueObj = await _unitOfWork.IssueRepository
                .GetByIdAsync(
                    createdIssue.Id,
                    "JobIssueAssets.Asset.AssetType");

            if (issueObj != null)
            {
                var issueAssets = issueObj.JobIssueAssets
                    .Where(x => x.IsActive && !x.IsDeleted);

                foreach (var issueAsset in issueAssets)
                {
                    var asset = issueAsset.Asset;

                    if (asset == null || !asset.AssetTypeId.HasValue)
                        continue;

                    var maintenanceSheetsByAssetId =
                        await _msAssetTypeService
                            .GetMSsByAssetTypeId(asset.AssetTypeId.Value);

                    foreach (var ms in maintenanceSheetsByAssetId)
                    {
                        await CreateJobMS(
                            ms,
                            createdJob,
                            $"Asset / {asset.AssetType?.Name}",
                            asset.Id);
                    }
                }
            }

            if (jobSubType != null && createdJob.JobSubTypeId.HasValue)
            {
                var maintenanceSheetsBySubTypeId =
                    await _msJobSubtypeService.GetMSsByJobSubtypeId(
                        createdJob.JobSubTypeId.Value);

                foreach (var ms in maintenanceSheetsBySubTypeId)
                {
                    await CreateJobMS(
                        ms,
                        createdJob,
                        $"Subtype / {jobSubType.Name}");
                }
            }
        }

        public async Task CreateJobMS(MaintenanceSheet ms, Job createdJob, string source, int? assetId = null)
        {
            if (!await IsAlreadyCreated(
                ms.Id,
                createdJob.Id,
                assetId))
            {
                var msJob = new JobMS
                {
                    CompanyId = createdJob.CompanyId,
                    JobId = createdJob.Id,
                    MaintenanceSheetId = ms.Id,
                    AssetId = assetId,
                    CreatedAt = DateTimeOffset.Now,
                    CreatedByUserId = createdJob.CreatedByUserId,
                    IsActive = true,
                    IsDeleted = false,
                    Source = source
                };

                await AddAsync(_mapper.Map<JobMSDto>(msJob));
            }
        }

        public async Task<IEnumerable<JobMSDto>> GetAllAsync(int jobId)
        {
            var jobMs = await _unitOfWork.JobMSRepsitory.GetAllAsync(jobId);
            return _mapper.Map<IEnumerable<JobMSDto>>(jobMs);
        }

        public async Task<JobMSDto> GetJobMSByIdAsync(int id)
        {
            
            var jobMS = await _unitOfWork.JobMSRepsitory.WhereIncluding(
                x => x.Id == id
                && x.IsActive
                && x.MaintenanceSheet.IsActive,
                x => x.MaintenanceSheet,
                x => x.MaintenanceSheet.MSFields,
                x => x.MSDatas);
            return _mapper.Map<JobMSDto>(jobMS);
        }
    }
}
