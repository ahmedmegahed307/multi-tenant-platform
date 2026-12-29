using AutoMapper;
using MultiTenantPlatform.Application.DTOs;
using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Application.Mapping
{
    public class MapProfile : Profile
    {
        public MapProfile()
        {
          

            //Address
            CreateMap<Address, AddressDto>().ReverseMap();

            //Asset
            CreateMap<Asset, AssetDto>()
                .ForMember(dest => dest.AssetTypeName, opt => opt.MapFrom(src => src.AssetType.Name))
                .ReverseMap();

            CreateMap<AssetDto, Asset>()
                .ForMember(dest => dest.AssetType, opt => opt.Ignore())
                .ForMember(dest => dest.AssetModel, opt => opt.Ignore())
                .ForMember(dest => dest.AssetManufacturer, opt => opt.Ignore())
                .ForMember(dest => dest.Client, opt => opt.Ignore());
            //AssetType
            CreateMap<AssetType, AssetTypeDto>()
             .ForMember(dest => dest.MaintenanceSheetsId, opt => opt.MapFrom(src => src.MSAssetTypes.Where(ms => ms.IsActive).Select(j => j.MaintenanceSheetId).ToList()))
             .ReverseMap();

            //MS Asset Type
            CreateMap<MSAssetType, MSAssetTypeDto>().ReverseMap();

            //jobMS
            CreateMap<JobMS, JobMSDto>().ReverseMap();


            //AssetModel
            CreateMap<AssetModel, AssetModelDto>().ReverseMap();

            //AssetManufacturer
            CreateMap<AssetManufacturer, AssetManufacturerDto>().ReverseMap();

            //Category
            CreateMap<Category, CategoryDto>().ReverseMap();
            CreateMap<SLA, SLADto>().ReverseMap();

            //MaintenanceSheet
            CreateMap<MaintenanceSheet, MaintenanceSheetDto>()
         .ForMember(dest => dest.JobSubTypesId, opt => opt.MapFrom(src => src.MSJobSubTypes.Where(ms => ms.IsActive).Select(j => j.JobSubTypeId).ToList())).ReverseMap();

            CreateMap<MSField, MSFieldDto>()
                .ForMember(dest => dest.FieldType, opt => opt.MapFrom(src => src.MSFieldType.Name))
                .ReverseMap();


            CreateMap<MSFieldDto, MSField>()
                .ForMember(dest => dest.MSFieldType, opt => opt.Ignore());

            CreateMap<MSFieldType, MSFieldTypeDto>().ReverseMap();

            //MSData
            CreateMap<MSData, MSDataDto>().ReverseMap();


            //Client
            CreateMap<Client, ClientDto>().ReverseMap();
            CreateMap<ClientDto, Client>()
                .ForMember(dest => dest.Contacts, opt => opt.Ignore())
                .ForMember(dest => dest.Assets, opt => opt.Ignore());


            CreateMap<ClientImportDto, Client>();
            //ClientContact
            CreateMap<Contact, ContactDto>().ReverseMap();

            //Notification
            CreateMap<Notification, NotificationDto>().ReverseMap();

            CreateMap<JobClosingDelay, JobClosingDelayDto>().ReverseMap();

            //Company
            CreateMap<Company, CompanyDto>().ReverseMap();

            //Contact
            CreateMap<Contact, ContactDto>().ReverseMap();


            //Job
            CreateMap<Job, JobDto>()
          .ReverseMap()
          .ForMember(dest => dest.PMVisitId,
              opt => opt.Ignore())
          .ForMember(dest => dest.PMVisit,
              opt => opt.Ignore());

            CreateMap<JobStatus, JobStatusDto>().ReverseMap();
            CreateMap<JobPriority, JobPriorityDto>().ReverseMap();



            //Job Attachment
            CreateMap<JobAttachment, JobAttachmentDto>().ReverseMap();

            //Job Session
            CreateMap<JobSession, JobSessionDto>().ReverseMap();
            CreateMap<JobSessionStatus, JobSessionStatusDto>().ReverseMap();


            //Job Part
            CreateMap<JobPart, JobPartDto>().ReverseMap();


            //JobAction
            CreateMap<JobAction, JobActionDto>().ReverseMap();
            CreateMap<JobActionType, JobActionTypeDto>().ReverseMap();

            //Job Type
            CreateMap<JobType, JobTypeDto>().ReverseMap();
            CreateMap<JobSubType, JobSubTypeDto>().ReverseMap();

            // Job SubType

            CreateMap<JobSubType, JobSubTypeDto>().ReverseMap();


            //Job Issue
            CreateMap<JobIssue, JobIssueDto>()
     .ForMember(
         dest => dest.AssetIds,
         opt => opt.MapFrom(src => src.JobIssueAssets
             .Where(x => x.IsActive && !x.IsDeleted)
             .Select(x => x.AssetId)))
     .ForMember(
         dest => dest.Assets,
         opt => opt.MapFrom(src => src.JobIssueAssets
             .Where(x => x.IsActive && !x.IsDeleted)
             .Select(x => x.Asset)));

            CreateMap<JobIssueDto, JobIssue>()
                .ForMember(
                    dest => dest.JobIssueAssets,
                    opt => opt.Ignore())
                .ForMember(
                    dest => dest.AssetId,
                    opt => opt.Ignore())
                .ForMember(
                    dest => dest.Asset,
                    opt => opt.Ignore());

            //Product
            CreateMap<Product, ProductDto>().ReverseMap();



            //User 
            CreateMap<User, UserDto>().ReverseMap();
            CreateMap<User, RegisterDto>().ReverseMap();

            //UserRole 
            CreateMap<UserRole, UserRoleDto>().ReverseMap();

            //Warehouse

            //ContactUsMessages
            CreateMap<ContactUsMessage, ContactUsMessageDto>().ReverseMap();

            //Reports - JobQuery
            CreateMap<Job, JobQueryResultDto>()
                .ForMember(dest => dest.EngineerName, opt => opt.MapFrom(src => src.LeadEngineer != null ? src.LeadEngineer.FirstName + " " + src.LeadEngineer.LastName : null))
                .ForMember(dest => dest.StatusName, opt => opt.MapFrom(src => src.JobStatus != null ? src.JobStatus.Status : null))
                .ForMember(dest => dest.PriorityName, opt => opt.MapFrom(src => src.JobPriority != null ? src.JobPriority.Name : null))
                .ForMember(dest => dest.JobTypeName, opt => opt.MapFrom(src => src.JobType != null ? src.JobType.Name : null))
                .ForMember(dest => dest.JobSubTypeName, opt => opt.MapFrom(src => src.JobSubType != null ? src.JobSubType.Name : null))
                .ForMember(dest => dest.ClientName, opt => opt.MapFrom(src => src.Client != null ? src.Client.Name : null))
                .ForMember(dest => dest.Description, opt => opt.MapFrom(src => src.JobIssues != null && src.JobIssues.Any() ? src.JobIssues.First().Description : null))
                .ForMember(dest =>dest.Resolution, opt => opt.MapFrom(src => src.JobIssues != null && src.JobIssues.Any() ? src.JobIssues.First().Resolution : null))
                .ForMember(dest=>dest.AddressLine1, opt => opt.MapFrom(src => src.Client != null ? src.Client.AddressLine1 : null))
                .ForMember(dest=>dest.AddressLine2, opt => opt.MapFrom(src => src.Client != null ? src.Client.AddressLine2 : null))
                .ForMember(dest=>dest.City, opt => opt.MapFrom(src => src.Client != null ? src.Client.City : null))
                .ForMember(dest => dest.JobId, opt => opt.MapFrom(src => src.Id))
                .ForMember(dest => dest.JobExternalId, opt => opt.MapFrom(src => src.ExternalId))
                .ForMember(dest => dest.TotalTravelTime,
                        opt => opt.MapFrom(src =>
                            src.JobSessions == null
                                ? 0.0
                                : src.JobSessions
                                    .Where(s =>
                                        s.TravelStart.HasValue &&
                                        s.TravelEnd.HasValue &&
                                        s.TravelEnd.Value >= s.TravelStart.Value)
                                    .Sum(s =>
                                        (s.TravelEnd.Value - s.TravelStart.Value)
                                        .TotalHours)))

                    .ForMember(dest => dest.TotalWorkTime,
                        opt => opt.MapFrom(src =>
                            src.JobSessions == null
                                ? 0.0
                                : src.JobSessions
                                    .Where(s =>
                                        s.WorkStart.HasValue &&
                                        s.WorkEnd.HasValue &&
                                        s.WorkEnd.Value >= s.WorkStart.Value)
                                    .Sum(s =>
                                        (s.WorkEnd.Value - s.WorkStart.Value)
                                        .TotalHours)))
                .ReverseMap();







            //Scheduler
            CreateMap<SchedulerEvent, SchedulerEventDto>().ReverseMap();

            //PPM
            CreateMap<ClientContract, ClientContractDto>()
               .ForMember(dest => dest.ClientName,
                   opt => opt.MapFrom(src =>
                       src.Client != null
                           ? src.Client.Name
                           : null));

            CreateMap<ClientContractDto, ClientContract>()
                .ForMember(dest => dest.Id,
                    opt => opt.Ignore())
                .ForMember(dest => dest.CompanyId,
                    opt => opt.Ignore())
                .ForMember(dest => dest.CreatedAt,
                    opt => opt.Ignore())
                .ForMember(dest => dest.CreatedByUserId,
                    opt => opt.Ignore())
                .ForMember(dest => dest.IsDeleted,
                    opt => opt.Ignore())
                .ForMember(dest => dest.Client,
                    opt => opt.Ignore())
                .ForMember(dest => dest.PMLines,
                    opt => opt.Ignore());


            // PM Line

            CreateMap<PMLine, PMLineDto>()
                .ForMember(dest => dest.JobSubTypeName,
                    opt => opt.MapFrom(src =>
                        src.JobSubType != null
                            ? src.JobSubType.Name
                            : null))
                .ForMember(dest => dest.RecurrenceEffectiveDate,
    opt => opt.Ignore())
                .ForMember(dest => dest.JobTypeId,
                    opt => opt.MapFrom(src =>
                        src.JobSubType != null
                            ? src.JobSubType.JobTypeId
                            : (int?)null))
                .ForMember(dest => dest.AssetIds,
                    opt => opt.MapFrom(src =>
                        src.PMLineAssets
                            .Where(x =>
                                x.IsActive &&
                                !x.IsDeleted &&
                                x.CompanyId == src.CompanyId)
                            .Select(x => x.AssetId)
                            .ToList()))
                .ForMember(dest => dest.Assets,
                    opt => opt.MapFrom(src =>
                        src.PMLineAssets
                            .Where(x =>
                                x.IsActive &&
                                !x.IsDeleted &&
                                x.CompanyId == src.CompanyId &&
                                x.Asset != null)
                            .Select(x => x.Asset)
                            .ToList()))
                .ForMember(dest => dest.EffectiveDate,
                    opt => opt.Ignore());

            CreateMap<PMLineDto, PMLine>()
                .ForMember(dest => dest.Id,
                    opt => opt.Ignore())
                .ForMember(dest => dest.CompanyId,
                    opt => opt.Ignore())
                .ForMember(dest => dest.ClientContractId,
                    opt => opt.Ignore())
                .ForMember(dest => dest.ExternalId,
                    opt => opt.Ignore())
                .ForMember(dest => dest.CreatedAt,
                    opt => opt.Ignore())
                .ForMember(dest => dest.CreatedByUserId,
                    opt => opt.Ignore())
                .ForMember(dest => dest.IsDeleted,
                    opt => opt.Ignore())
                .ForMember(dest => dest.ClientContract,
                    opt => opt.Ignore())
                .ForMember(dest => dest.JobSubType,
                    opt => opt.Ignore())
                .ForMember(dest => dest.PMLineAssets,
                    opt => opt.Ignore())
                .ForMember(dest => dest.PMVisits,
                    opt => opt.Ignore());


            // PM Visit

            CreateMap<PMVisit, PMVisitDto>()
                .ForMember(dest => dest.IsGenerated,
                    opt => opt.MapFrom(src =>
                        src.GeneratedAt.HasValue ||
                        src.Job != null))
                .ForMember(dest => dest.JobId,
                    opt => opt.MapFrom(src =>
                        src.Job != null
                            ? (int?)src.Job.Id
                            : null))
                .ForMember(dest => dest.JobExternalId,
                    opt => opt.MapFrom(src =>
                        src.Job != null
                            ? src.Job.ExternalId
                            : (int?)null));

            CreateMap<PMVisitDto, PMVisit>()
                .ForMember(dest => dest.Id,
                    opt => opt.Ignore())
                .ForMember(dest => dest.CompanyId,
                    opt => opt.Ignore())
                .ForMember(dest => dest.PMLineId,
                    opt => opt.Ignore())
                .ForMember(dest => dest.ExternalId,
                    opt => opt.Ignore())
                .ForMember(dest => dest.OccurrenceDate,
                    opt => opt.Ignore())
                .ForMember(dest => dest.GeneratedAt,
                    opt => opt.Ignore())
                .ForMember(dest => dest.GeneratedByUserId,
                    opt => opt.Ignore())
                .ForMember(dest => dest.PONumber,
                    opt => opt.Ignore())
                .ForMember(dest => dest.AmountPerVisit,
                    opt => opt.Ignore())
                .ForMember(dest => dest.IsActive,
                    opt => opt.Ignore())
                .ForMember(dest => dest.IsDeleted,
                    opt => opt.Ignore())
                .ForMember(dest => dest.CreatedAt,
                    opt => opt.Ignore())
                .ForMember(dest => dest.CreatedByUserId,
                    opt => opt.Ignore())
                .ForMember(dest => dest.PMLine,
                    opt => opt.Ignore())
                .ForMember(dest => dest.GeneratedByUser,
                    opt => opt.Ignore())
                .ForMember(dest => dest.Job,
                    opt => opt.Ignore());

            // PPM Generation History

            CreateMap<PMGenerationRunItem, PMGenerationRunItemDto>();

            CreateMap<PMGenerationRun, PMGenerationRunDto>()
                .ForMember(dest => dest.TotalVisits,
                    opt => opt.MapFrom(src => src.Items.Count))
                .ForMember(dest => dest.CreatedCount,
                    opt => opt.MapFrom(src =>
                        src.Items.Count(x => x.Outcome == "Created")))
                .ForMember(dest => dest.AlreadyGeneratedCount,
                    opt => opt.MapFrom(src =>
                        src.Items.Count(x => x.Outcome == "AlreadyGenerated")))
                .ForMember(dest => dest.SkippedCount,
                    opt => opt.MapFrom(src =>
                        src.Items.Count(x => x.Outcome == "Skipped")))
                .ForMember(dest => dest.FailedCount,
                    opt => opt.MapFrom(src =>
                        src.Items.Count(x => x.Outcome == "Failed")))
                .ForMember(dest => dest.PendingCount,
                    opt => opt.MapFrom(src =>
                        src.Items.Count(x => x.Outcome == "Pending")));


            //Mobile
            CreateMap<Job, MobileJobDto>()
              .ForMember(dest=>dest.SiteName, opt => opt.MapFrom(src => src.Client.Name))
              .ForMember(dest => dest.SiteContactName, opt => opt.MapFrom(src => src.Client.Name))
              .ForMember(dest => dest.SiteContactEmail, opt => opt.MapFrom(src => src.Client.PrimaryContactEmail))
              .ForMember(dest => dest.SiteContactNumber, opt => opt.MapFrom(src => src.Client.PrimaryContactPhone))
              .ForMember(dest => dest.SiteAddress, opt => opt.MapFrom(src => (src.Client.AddressLine1 ?? string.Empty) + (!string.IsNullOrEmpty(src.Client.AddressLine2) ? " " + src.Client.AddressLine2 : string.Empty)))
              .ForMember(dest => dest.SiteLatitude, opt => opt.MapFrom(src => src.Client.Latitude))
              .ForMember(dest => dest.SiteLongitude, opt => opt.MapFrom(src => src.Client.Longitude))
              .ForMember(dest => dest.Priority, opt => opt.MapFrom(src => src.JobPriority.Name));

        }
    }
}
