using Microsoft.EntityFrameworkCore.Storage;
using MultiTenantPlatform.Domain.Repositories;

namespace MultiTenantPlatform.Domain.UnitOfWork
{
    public interface IUnitOfWork : IDisposable
    {
        IAddressRepository AddressRepository { get; }
        IAssetRepository AssetRepository { get; }
        IAssetTypeRepository AssetTypeRepository { get; }
        IAssetModelRepository AssetModelRepository { get; }
        IAssetManufacturerRepository AssetManufacturerRepository { get; }
        ICategoryRepository CategoryRepository { get; }
        IUserRoleRepository UserRoleRepository { get; }
        IUserRepository UserRepository { get; }
        IClientRepository ClientRepository { get; }
        IContactRepository ContactRepository { get; }
        ICompanyRepository CompanyRepository { get; }
        IJobAttachmentRepository JobAttachmentRepository { get; }
        IJobTypeRepository JobTypeRepository { get; }
        IJobSubTypeRepository JobSubTypeRepository { get; }
        IJobStatusRepository JobStatusRepository { get; }
        IJobPriorityRepository JobPriorityRepository { get; }
        IIssueRepository IssueRepository { get; }
        IJobRepository JobRepository { get; }

        IProductRepository ProductRepository { get; }
       

        IMSFieldTypeRepository MSFieldTypeRepository { get; }
        IMSRepository MSRepository { get; }
        IMSFieldRepository MSFieldRepository { get; }
        IMSDataRepository MSDataRepository { get; }
        IMSJobSubTypeRepository MSJobSubTypeRepository { get; }
        IMSAssetTypeRepository MSAssetTypeRepository { get; }
        IJobMSRepsitory JobMSRepsitory { get; }
        IJobSessionStatusRepository JobSessionStatusRepository { get; }
        IJobSessionRepository JobSessionRepository { get; }
        IJobActionStatusRepository JobActionStatusRepository { get; }
        IJobActionRepository JobActionRepository { get; }
        INotificationRepository NotificationRepository { get; }
        IPartRepository PartRepository { get; }
        IMarketingRepository MarketingRepository { get; }

        //reports
        IReportRepository ReportRepository { get; }

        IOfflineDiagnosticRepository OfflineDiagnosticRepository { get; }

        //Scheduler
        ISchedulerEventRepository SchedulerEventRepository { get; }

        //Mobile
        IMobileRepository MobileRepository { get; }
        IEngineerLocationRepository EngineerLocationRepository { get; }
        IJobClosingDelayRepository JobClosingDelayRepository { get; }
        ISLARepository SLARepository { get; }
        //PPM
        IClientContractRepository ClientContractRepository { get; }

        IPMLineRepository PMLineRepository { get; }

        IPMVisitRepository PMVisitRepository { get; }
        IPMGenerationRunRepository PMGenerationRunRepository { get; }
        Task CommitAsync();
        Task<IDbContextTransaction> BeginTransactionAsync();
        IExecutionStrategy CreateExecutionStrategy();
        
        void Commit();

        Task<List<Dictionary<string, object>>> ExecuteSqlQueryAsync(string sqlQuery);
        Task<T> ExecutePPMTransactionAsync<T>(
        Func<Task<T>> operation);
    }
}
