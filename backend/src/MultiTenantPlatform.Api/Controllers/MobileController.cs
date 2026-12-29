using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Net;
using System.Security.Claims;
using MultiTenantPlatform.Application.IServices;
using MultiTenantPlatform.Shared.DTOs;
using MultiTenantPlatform.Shared.Entities.CurrentUser;

namespace MultiTenantPlatform.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize]
    public class MobileController : ControllerBase
    {
        private readonly IMobileService _mobileService;
        private readonly IMSDataService _msDataService;
        private readonly IProductService _productService;
        private readonly IPartService _partService;
        private readonly IAssetService _assetService;
        private readonly IResponseService _responseService;


        public MobileController(
            IMobileService mobileService, 
            IMSDataService msDataService,
            IPartService partService,
            IProductService productService,
            IResponseService responseService,
            IAssetService assetService)
        {
            _mobileService = mobileService;
            _msDataService = msDataService;
            _partService = partService;
            _productService = productService;
            _responseService = responseService;
            _assetService = assetService;
        }

        #region Jobs
        [HttpGet("GetAllJobsByEngineerId")]
        [ProducesResponseType(StatusCodes.Status403Forbidden)]
        [ProducesResponseType(StatusCodes.Status401Unauthorized)]
        [ProducesResponseType(StatusCodes.Status200OK)]
        public async Task<IActionResult> GetAllJobsByEngineerIdAsync(int engineerId)
        {
            var currentUser = GetCurrentUser();

            if (currentUser.UserId != engineerId)
                return Execute(new ResponseDataDto
                {
                    Success = false,
                    Code = HttpStatusCode.Unauthorized,
                    Message = "Unauthorized access"
                });

            var engineerJobs = await _mobileService.GetAllJobsByEngineerIdAsync(engineerId);
            return Execute(new ResponseDataDto
            {
                Success = true,
                Code = HttpStatusCode.OK,
                Data = engineerJobs,
                Message = "Success"
            });
        }

        [HttpGet("GetJobById")]
        [ProducesResponseType(StatusCodes.Status403Forbidden)]
        [ProducesResponseType(StatusCodes.Status401Unauthorized)]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        public async Task<IActionResult> GetJobByIdAsync(int jobId)
        {
            var currentUser = GetCurrentUser();
            var job = await _mobileService.GetJobByIdAsync(jobId,currentUser.UserId);
               

                return Execute(new ResponseDataDto
                {
                    Success = true,
                    Code = HttpStatusCode.OK,
                    Data = job,
                    Message = "Success"
                });
            
        }

        [HttpPost("CloseJobByLeadEngineer")]
        public async Task<IActionResult> CloseJobByLeadEngineerAsync([FromForm] CloseJobDto closeJobDto)
        {
            await _mobileService.CloseJobByLeadEngineer(closeJobDto);
            return Execute(new ResponseDataDto
            {
                Success = true,
                Code = HttpStatusCode.NoContent,
                Data = null,
                Message = "Success"
            });
        }


        [HttpPost("CloseJobByAssistantEngineer")]
        public async Task<IActionResult> CloseJobByAssistantEngineer(CloseJobDto closeJobDto)
        {
            await _mobileService.CloseJobByAssistantEngineer(closeJobDto);
            return Execute(new ResponseDataDto
            {
                Success = true,
                Code = HttpStatusCode.NoContent,
                Data = null,
                Message = "Success"
            });
        }

        #endregion Jobs


        #region Sessions

        [HttpPost("UpdateSessionStatus")]
        [ProducesResponseType(StatusCodes.Status204NoContent)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        public async Task<IActionResult> UpdateSessionStatusAsync(MobileJobSessionActionDto actionDto)
        {
            var currentUser = GetCurrentUser();
            if (currentUser.UserId != actionDto.UserId)
            {
                return Execute(new ResponseDataDto
                {
                    Success = false,
                    Code = HttpStatusCode.Unauthorized,
                    Message = "Unauthorized access"
                });

            }
             await _mobileService.UpdateSessionStatusAsync(actionDto);

            return Execute(new ResponseDataDto
            {
                Code = HttpStatusCode.NoContent,
                Success = true,
                Message = "success"
            });
        }

        #endregion Sessions


        #region Issue

        [HttpPut("UpdateIssueResolution")]
        [ProducesResponseType(StatusCodes.Status204NoContent)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        public async Task<IActionResult> UpdateIssueResolutionAsync(MobileIssueResolutionUpdateDto dto)
        {

            var currentUser = GetCurrentUser();
            if (currentUser.UserId != dto.UserId)
            {
                return Execute(new ResponseDataDto
                {
                    Code = HttpStatusCode.Unauthorized,
                    Message = "Unauthorized access"
                });

            }

            await _mobileService.UpdateIssueResolutionAsync(dto);
            return Execute(new ResponseDataDto
            {
                Code = HttpStatusCode.NoContent,
                Success = true,
                Message = "success"
            });
        }

        [HttpPost("CreateIssue")]
        [ProducesResponseType(StatusCodes.Status403Forbidden)]
        [ProducesResponseType(StatusCodes.Status401Unauthorized)]
        [ProducesResponseType(StatusCodes.Status200OK)]
        public async Task<IActionResult> CreateIssue(MobileJobIssueDto jobIssueDto)
        {
            var res = await _mobileService.CreateIssue(jobIssueDto);
            return Execute(new ResponseDataDto
            {
                Success = true,
                Code = HttpStatusCode.Created,
                Message = "Success"
            });

        }


        #endregion Issue


        #region MaintenaceSheets

        [HttpPost("MSDataBatchCreate")]
        public async Task<IActionResult> BatchCreateMSData(IEnumerable<MSDataDto> msDataCreateDtos)
        {
            await _msDataService.BatchCreateMSData(msDataCreateDtos);

           
                return Execute(new ResponseDataDto
                {
                    Success = true,
                    Code = HttpStatusCode.Created,
                    Message = "Success"
                });
           
        }

        [HttpPut("MSDataBatchUpdate")]
        public async Task<IActionResult> BatchUpdateMSData(IEnumerable<MSDataDto> msDataUpdateDtos)
        {
            await _msDataService.BatchUpdateMSData(msDataUpdateDtos);

                return Execute(new ResponseDataDto
                {
                    Success = true,
                    Code = HttpStatusCode.OK,
                    Message = "Success"
                });
        }


        #endregion MaintenaceSheets


        #region Parts
        [HttpGet("GetAllProducts")]
        [ProducesResponseType(StatusCodes.Status403Forbidden)]
        [ProducesResponseType(StatusCodes.Status401Unauthorized)]
        [ProducesResponseType(StatusCodes.Status200OK)]
        public async Task<IActionResult> GetAllProducts(int companyId)
        {
            var products = await _productService.GetAllAsync(isActive:true,companyId);
            return Execute(new ResponseDataDto
            {
                Success = true,
                Code = HttpStatusCode.OK,
                Data = products,
                Message = "Success"
            });
        }

        [HttpPost("CreatePart")]
        [ProducesResponseType(StatusCodes.Status403Forbidden)]
        [ProducesResponseType(StatusCodes.Status401Unauthorized)]
        [ProducesResponseType(StatusCodes.Status200OK)]
        public async Task<IActionResult> CreatePart(JobPartDto partdto)
        {
            var res = await _partService.AddAsync(partdto);
                return Execute(new ResponseDataDto{
                    Success = true,
                    Code = HttpStatusCode.Created,
                    Message = "Success" });
         
        }
        [HttpPut("UpdatePart")]
        [ProducesResponseType(StatusCodes.Status403Forbidden)]
        [ProducesResponseType(StatusCodes.Status401Unauthorized)]
        [ProducesResponseType(StatusCodes.Status200OK)]
        public async Task<IActionResult> UpdatePart(JobPartDto partdto)
        {
             await _partService.Update(partdto.Id, partdto);

            
                return Execute(new ResponseDataDto{
                    Success = true,
                    Code = HttpStatusCode.NoContent,
                    Message = "Success"});
     
        }

        [HttpDelete("DeletePart")]
        [ProducesResponseType(StatusCodes.Status403Forbidden)]
        [ProducesResponseType(StatusCodes.Status401Unauthorized)]
        [ProducesResponseType(StatusCodes.Status200OK)]
        public async Task<IActionResult> DeletePart(int id)
        {
            var part = await _partService.GetByIdAsync(id);
             _partService.Remove(part);

            return Execute(new ResponseDataDto {
                Success = true,
                Code = HttpStatusCode.OK,
                Data = null,
                Message = "Success" });
        }
        #endregion Parts

        #region Assets
        [HttpGet("GetAllAssets")]
        [ProducesResponseType(StatusCodes.Status403Forbidden)]
        [ProducesResponseType(StatusCodes.Status401Unauthorized)]
        [ProducesResponseType(StatusCodes.Status200OK)]
        public async Task<IActionResult> GetAllAssets(int companyId, int clientId)
        {
            var assets = await _assetService.Where(a => a.CompanyId == companyId && a.ClientId == clientId && a.IsActive);
            return Execute(new ResponseDataDto
            {
                Success = true,
                Code = HttpStatusCode.OK,
                Data = assets,
                Message = "Success"
            });
        }

        [HttpPost("CreateAsset")]
        [ProducesResponseType(StatusCodes.Status403Forbidden)]
        [ProducesResponseType(StatusCodes.Status401Unauthorized)]
        [ProducesResponseType(StatusCodes.Status200OK)]
        public async Task<IActionResult> CreateAsset(AssetDto assetDto)
        {
            var res = await _assetService.AddAsync(assetDto);
            return Execute(new ResponseDataDto
            {
                Success = true,
                Code = HttpStatusCode.Created,
                Message = "Success"
            });

        }
        [HttpPut("UpdateAsset")]
        [ProducesResponseType(StatusCodes.Status403Forbidden)]
        [ProducesResponseType(StatusCodes.Status401Unauthorized)]
        [ProducesResponseType(StatusCodes.Status200OK)]
        public async Task<IActionResult> UpdateAsset(AssetDto assetDto)
        {
            await _assetService.Update(assetDto.Id, assetDto);


            return Execute(new ResponseDataDto
            {
                Success = true,
                Code = HttpStatusCode.NoContent,
                Message = "Success"
            });

        }
        #endregion


        #region Engineer Location

        [HttpPost("CreateEngineerLocation")]
        [ProducesResponseType(StatusCodes.Status201Created)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [ProducesResponseType(StatusCodes.Status401Unauthorized)]
        public async Task<IActionResult> CreateEngineerLocation(EngineerLocationCreateDto dto)
        {
            var currentUser = GetCurrentUser();

            await _mobileService.CreateEngineerLocationAsync(currentUser.UserId,dto);

            return Execute(new ResponseDataDto
            {
                Success = true,
                Code = HttpStatusCode.Created,
                Message = "Engineer location created successfully"
            });
        }
        [HttpGet("GetLatestEngineerLocationsToday")]
        [ProducesResponseType(StatusCodes.Status200OK)]
        public async Task<IActionResult> GetLatestEngineerLocationsToday(int companyId)
        {
            var locations =await _mobileService.GetLatestEngineerLocationsTodayAsync(companyId);

            return Execute(new ResponseDataDto
            {
                Success = true,
                Code = HttpStatusCode.OK,
                Data = locations,
                Message = "Success"
            });
        }
        #endregion
        private CurrentUser GetCurrentUser()
        {
            try
            {
                ClaimsPrincipal user = HttpContext.User;
                int userId = Convert.ToInt32(HttpContext.User.FindFirst("userId").Value);
                string userEmail = user.FindFirst(ClaimTypes.Email).Value;

                return new CurrentUser
                {
                    UserId = userId,
                    UserEmail = userEmail
                };
            }
            catch (Exception ex)
            {
                var message = ex.Message;
                return null;
            }
        }
        private IActionResult Execute(ResponseDataDto response)
        {
            return _responseService.CreateResponse(response.Code, response.Data, response.Message);
        }



    }
}
