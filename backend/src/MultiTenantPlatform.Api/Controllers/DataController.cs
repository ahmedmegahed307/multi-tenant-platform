using AutoMapper;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Net;
using MultiTenantPlatform.Application.IServices;
using MultiTenantPlatform.Application.Services;

using MultiTenantPlatform.Application.DTOs;

namespace MultiTenantPlatform.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize]
    public class DataController : ControllerBase
    {
        private readonly IUserService _userService;
        private readonly IClientService _clientService;
        private readonly IContactService _contactService;
        private readonly IJobPriorityService _jobPriorityService;
        private readonly IJobTypeService _jobTypeService;
        private readonly IJobSubTypeService _jobSubTypeService;
        private readonly IAssetModelService _assetModelService;
        private readonly IAssetTypeService _assetTypeService;
        private readonly IAssetManufacturerService _assetManufacturerService;
        private static readonly object _triggerLock = new object();
        private static bool _isProcessingEmails = false;
        private readonly IMapper _mapper;
        private readonly ISampleDataService _sampleDataService;

        public DataController(
            IUserService userService,
            IClientService clientService,
            IContactService contactService,
            IJobPriorityService jobPriorityService,
            IJobTypeService jobTypeService,
            IJobSubTypeService jobSubTypeService,
            IAssetModelService assetModelService,
            IAssetTypeService assetTypeService,
            IAssetManufacturerService assetManufacturerService,
            ISampleDataService sampleDataService
            , IMapper mapper)
        {
            _userService = userService;
            _clientService = clientService;
            _contactService = contactService;
            _jobPriorityService = jobPriorityService;
            _jobTypeService = jobTypeService;
            _jobSubTypeService = jobSubTypeService;
            _assetModelService = assetModelService;
            _assetTypeService = assetTypeService;
            _assetManufacturerService = assetManufacturerService;
            _mapper = mapper;
            _sampleDataService = sampleDataService;
        }

        [HttpGet("GenerateSampleJobs")]
        public async Task<IActionResult> GenerateSampleJobs()
        {
            lock (_triggerLock)
            {
                if (_isProcessingEmails)
                {
                    return Conflict("Sample job generation is already in progress.");
                }

                _isProcessingEmails = true;
            }

            try
            {
                await _sampleDataService.GenerateSampleJobs();

                return Ok(new
                {
                    Message = "Sample jobs generated successfully."
                });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new
                {
                    Message = "An error occurred while generating sample jobs.",
                    Detail = ex.Message
                });
            }
            finally
            {
                lock (_triggerLock)
                {
                    _isProcessingEmails = false;
                }
            }
        }

        [HttpGet("GetJobCreationData")]
        public async Task<IActionResult> GetJobCreationData(int companyId)
        {
            //TODO: add data service for the mapping

            var engineers = await _userService.GetAllEngineers(isActive: true, companyId);
             engineers = engineers.Select(x => new UserDto {
                 Id = x.Id,
                 Initials = x.Initials, 
                 FirstName = x.FirstName,
                 LastName = x.LastName,
                 FullName = x.FullName}).ToList();
            var clients = await _clientService.GetAllAsync(isActive: true, companyId);
            clients = clients.Select(x => new ClientDto
            {
                Id = x.Id,
                Code = x.Code,
                Name = x.Name,
                PrimaryContactEmail = x.PrimaryContactEmail,
                PrimaryContactPhone = x.PrimaryContactPhone,
                PrimaryContactName = x.PrimaryContactName,
                AddressLine1 = x.AddressLine1,
                AddressLine2 = x.AddressLine2,
                City = x.City,
            }).ToList();
            var jobTypes = await _jobTypeService.GetAllAsync(isActive: true, companyId);
            jobTypes = jobTypes.Select(x => new JobTypeDto
            {
                Id = x.Id,
                Name = x.Name
            }).ToList();
            var jobSubTypes = await _jobSubTypeService.GetAllAsync(isActive: true, companyId);
            var contacts = await _contactService.GetAllAsync(isActive: true, companyId);

            var responseData = new
            {
                Code = HttpStatusCode.OK,
                Message = "Successful",
                Data = new
                {
                    Engineers = engineers,
                    Clients = clients,
                    JobTypes = jobTypes,
                    JobSubTypes = jobSubTypes,
                    Contacts = contacts
                }
            };

            return Ok(responseData);
        }

        [HttpGet("GetAssetCreationData")]
        public async Task<IActionResult> GetAssetCreationData(int companyId)
        {
            var assetModels = await _assetModelService.GetAllAsync(isActive: true, companyId);
            var assetTypes = await _assetTypeService.GetAllAsync(isActive: true, companyId);
            var assetManufacturers = _mapper.Map<IEnumerable<AssetManufacturerDto>>(await _assetManufacturerService.GetAllAsync(isActive: true, companyId));
            var clients = await _clientService.GetAllAsync(isActive: true, companyId);

            var responseData = new
            {
                Code = HttpStatusCode.OK,
                Message = "Successful",
                Data = new
                {
                    AssetModels = assetModels,
                    AssetTypes = assetTypes,
                    AssetManufacturers = assetManufacturers,
                    Clients = clients,
                }
            };

            return Ok(responseData);
        }

        [HttpGet("GetMobileAssetCreationData")]
        public async Task<IActionResult> GetMobileAssetCreationData(int companyId)
        {
            var assetModels = await _assetModelService.GetAllAsync(isActive: true, companyId);
            var assetTypes = await _assetTypeService.GetAllAsync(isActive: true, companyId);
            var assetManufacturers = _mapper.Map<IEnumerable<AssetManufacturerDto>>(await _assetManufacturerService.GetAllAsync(isActive: true, companyId));
            

            var responseData = new
            {
                Code = HttpStatusCode.OK,
                Message = "Successful",
                Data = new
                {
                    AssetModels = assetModels,
                    AssetTypes = assetTypes,
                    AssetManufacturers = assetManufacturers
                }
            };

            return Ok(responseData);
        }
    }
}
