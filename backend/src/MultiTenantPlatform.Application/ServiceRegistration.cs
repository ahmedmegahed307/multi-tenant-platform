using Microsoft.Extensions.DependencyInjection;
using MultiTenantPlatform.Application.IServices;
using MultiTenantPlatform.Application.Services;

namespace MultiTenantPlatform.Application
{
    public static class ServiceRegistration
    {
        public static void RegisterServices(this IServiceCollection serviceCollection)
        {

            //TODO: fix parameter in service.
            serviceCollection.AddScoped(typeof(IService<,>), typeof(Service<,>));
            serviceCollection.AddScoped<IAuthService, AuthService>();
            serviceCollection.AddScoped<IResponseService, ResponseService>();
            serviceCollection.AddScoped<ICompanyService, CompanyService>();
            serviceCollection.AddScoped<IAssetService, AssetService>();
            serviceCollection.AddScoped<IAssetTypeService, AssetTypeService>();
            serviceCollection.AddScoped<IAssetModelService, AssetModelService>();
            serviceCollection.AddScoped<IAssetManufacturerService, AssetManufacturerService>();
            serviceCollection.AddScoped<ICategoryService, CategoryService>();
            serviceCollection.AddScoped<IProductService, ProductService>();
            serviceCollection.AddScoped<IJobStatusService, JobStatusService>();
            serviceCollection.AddScoped<IJobPriorityService, JobPriorityService>();
            serviceCollection.AddScoped<IUserService, UserService>();
            serviceCollection.AddScoped<IUserRoleService, UserRoleService>();
            serviceCollection.AddScoped<IJobService, JobService>();
            serviceCollection.AddScoped<IMSService, MSService>();
            serviceCollection.AddScoped<IEmailService, EmailService>();
            serviceCollection.AddScoped<IAddressService, AddressService>();
            serviceCollection.AddScoped<IContactService, ContactService>();
            serviceCollection.AddScoped<IClientService, ClientService>();
            serviceCollection.AddScoped<IJobTypeService, JobTypeService>();
            serviceCollection.AddScoped<IJobSubTypeService, JobSubTypeService>();
            serviceCollection.AddScoped<IJobPriorityService, JobPriorityService>();
            serviceCollection.AddScoped<IJobIssueService, JobIssueService>();
            serviceCollection.AddScoped<IJobSessionService, JobSessionService>();
            serviceCollection.AddScoped<IJobAttachmentService, JobAttachmentService>();
            serviceCollection.AddScoped<IPartService, PartService>();
            serviceCollection.AddScoped<IMarketingService, MarketingService>();
            serviceCollection.AddScoped<IJobClosingDelayService, JobClosingDelayService>();

            //reports
            serviceCollection.AddScoped<IReportService, ReportService>();

            //JobActions
            serviceCollection.AddScoped<IJobActionService, JobActionService>();

            //Notification
            serviceCollection.AddScoped<INotificationService, NotificationService>();

            //ppm
            serviceCollection.AddScoped<IClientContractService, ClientContractService>();
            serviceCollection.AddScoped<IPMLineService, PMLineService>();
            serviceCollection.AddScoped<IPMVisitService, PMVisitService>();
            serviceCollection.AddScoped<IPMGeneratorService, PMGeneratorService>();




            //Scheduler
            serviceCollection.AddScoped<ISchedulerEventService, SchedulerEventService>();

            //MaintenanceSheets
            serviceCollection.AddScoped<IMSService, MSService>();
            serviceCollection.AddScoped<IMSJobSubtypeService, MSJobSubtypeService>();
            serviceCollection.AddScoped<IMSAssetTypeService, MSAssetTypeService>();
            serviceCollection.AddScoped<IMSFieldService, MSFieldService>();
            serviceCollection.AddScoped<IJobMSService, JobMSService>();
            serviceCollection.AddScoped<IMSDataService, MSDataService>();

            //Auto Data Generation
            serviceCollection.AddScoped<ISampleDataService, SampleDataService>();

            serviceCollection.AddScoped<ISLAService, SLAService>();

            //PDF
            serviceCollection.AddScoped<IPDFService, PDFService>();
            serviceCollection.AddScoped<ICurrentUserService, CurrentUserService>();
          //  serviceCollection.AddHttpContextAccessor();
            serviceCollection.AddHttpContextAccessor();
            //Mobile
            serviceCollection.AddScoped<IMobileService, MobileService>();
                        serviceCollection.AddScoped<IMarketingService, MarketingService>();

            //Blob
            // Blob
            serviceCollection.AddScoped<IBlobService>(provider =>
            {
                return new BlobService(
                    "UseDevelopmentStorage=true",
                    "attachments"
                );
            });

        }
    }
}
