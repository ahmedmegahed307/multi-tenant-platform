using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Storage;
using MultiTenantPlatform.Infrastructure;
using System.Data;
using MultiTenantPlatform.Domain.Repositories;
using MultiTenantPlatform.Domain.UnitOfWork;
using MultiTenantPlatform.Infrastructure.Repositories;

namespace MultiTenantPlatform.Infrastructure.UnitOfWorks
{
    public class UnitOfWork : IUnitOfWork
    {
        private readonly AppDbContext _context;
        private IDbContextTransaction _transaction;

        private IAssetRepository _assetRepository;
        private IAssetTypeRepository _assetTypeRepository;
        private IAssetModelRepository _assetModelRepository;
        private IAssetManufacturerRepository _assetManufacturerRepository;
        private IAddressRepository _addressRepository;
        private IProductRepository _productRepository;
        private ICategoryRepository _categoryRepository;
        private IUserRoleRepository _userRoleRepository;
        private IUserRepository _userRepository;
        private IClientRepository _clientRepository;
        private IContactRepository _contactRepository;
        private ICompanyRepository _companyRepository;
        private IJobAttachmentRepository _jobAttachmentRepository;
        private IJobTypeRepository _jobTypeRepository;
        private IJobSubTypeRepository _jobSubTypeRepository;
        private IJobStatusRepository _jobStatusRepository;
        private IJobPriorityRepository _jobPriorityRepository;
        private IJobRepository _jobRepository;
        private IIssueRepository _issueRepository;
        private IMSFieldTypeRepository _msFieldTypeRepository;
        private IMSRepository _msRepository;
        private IMSFieldRepository _msFieldRepository;
        private IMSDataRepository _msDataRepository;
        private IJobMSRepsitory _jobMSRepository;
        private IMSJobSubTypeRepository _msJobSubTypeRepository;
        private IMSAssetTypeRepository _msAssetTypeRepository;
        private IJobSessionStatusRepository _jobSessionStatusRepository;
        private IJobSessionRepository _jobSessionRepository;
        private IJobActionStatusRepository _jobActionStatusRepository;
        private IJobActionRepository _jobActionRepository;
        private IMarketingRepository _marketingRepository;
        private IOfflineDiagnosticRepository _offlineDiagnosticRepository;
        private INotificationRepository _notificationRepository;
        private IPartRepository _partRepository;
        //reports
        private IReportRepository _reportRepository;
        // PPM
        private IClientContractRepository _clientContractRepository;
        private IPMGenerationRunRepository _pmGenerationRunRepository;
        private IPMLineRepository _pmLineRepository;

        private IPMVisitRepository _pmVisitRepository;

        //Scheduler
        private ISchedulerEventRepository _schedulerEventRepository;
        private ISLARepository _slaRepository;

        //Mobile
        private IMobileRepository _mobileRepository;
        private IEngineerLocationRepository _engineerLocationRepository;
        private IJobClosingDelayRepository _jobClosingDelayRepository;
        public UnitOfWork(AppDbContext context) => _context = context;
        public IAssetRepository AssetRepository => _assetRepository ??= new AssetRepository(_context);
        public IAssetModelRepository AssetModelRepository => _assetModelRepository ??= new AssetModelRepository(_context);
        public IAssetTypeRepository AssetTypeRepository => _assetTypeRepository ??= new AssetTypeRepository(_context);
        public IAssetManufacturerRepository AssetManufacturerRepository => _assetManufacturerRepository ??= new AssetManufacturerRepository(_context);
        public IAddressRepository AddressRepository => _addressRepository ??= new AddressRepository(_context);
        public ICategoryRepository CategoryRepository => _categoryRepository ??= new CategoryRepository(_context);
        public IProductRepository ProductRepository => _productRepository ??= new ProductRepository(_context);
     
        public IUserRoleRepository UserRoleRepository => _userRoleRepository ??= new UserRoleRepository(_context);
        public IUserRepository UserRepository => _userRepository ??= new UserRepository(_context);
        public IClientRepository ClientRepository => _clientRepository ??= new ClientRepository(_context);
        public IContactRepository ContactRepository => _contactRepository ??= new ContactRepository(_context);
        public ICompanyRepository CompanyRepository => _companyRepository ??= new CompanyRepository(_context);
        public IJobAttachmentRepository JobAttachmentRepository => _jobAttachmentRepository ??= new JobAttachmentRepository(_context);
        public IJobTypeRepository JobTypeRepository => _jobTypeRepository ??= new JobTypeRepository(_context);
        public IJobSubTypeRepository JobSubTypeRepository => _jobSubTypeRepository ??= new JobSubTypeRepository(_context);
        public IJobStatusRepository JobStatusRepository => _jobStatusRepository ??= new JobStatusRepository(_context);
        public IJobPriorityRepository JobPriorityRepository => _jobPriorityRepository ??= new JobPriorityRepository(_context);
        public IJobRepository JobRepository => _jobRepository ??= new JobRepository(_context);
        public IIssueRepository IssueRepository => _issueRepository ??= new IssueRepository(_context);
        public IMSFieldTypeRepository MSFieldTypeRepository => _msFieldTypeRepository ??= new MSFieldTypeRepository(_context);
        public IMSRepository MSRepository => _msRepository ??= new MSRepository(_context);
        public IMSFieldRepository MSFieldRepository => _msFieldRepository ??= new MSFieldRepository(_context);
        public IMSDataRepository MSDataRepository => _msDataRepository ??= new MSDataRepository(_context);
        public IJobMSRepsitory JobMSRepsitory => _jobMSRepository ??= new JobMSRepository(_context);
        public IMSJobSubTypeRepository MSJobSubTypeRepository => _msJobSubTypeRepository ??= new MSJobSubTypeRepository(_context);
        public IMSAssetTypeRepository MSAssetTypeRepository => _msAssetTypeRepository ??= new MSAssetTypeRepository(_context);

     
        public IJobSessionStatusRepository JobSessionStatusRepository
            => _jobSessionStatusRepository ??= new JobSessionStatusRepository(_context);

        public IJobSessionRepository JobSessionRepository
            => _jobSessionRepository ??= new JobSessionRepository(_context);

        public IJobActionStatusRepository JobActionStatusRepository
            => _jobActionStatusRepository ??= new JobActionStatusRepository(_context);

        public IJobActionRepository JobActionRepository
            => _jobActionRepository ??= new JobActionRepository(_context);

        public IMarketingRepository MarketingRepository
            => _marketingRepository ??= new MarketingRepository(_context);


        public INotificationRepository NotificationRepository
            => _notificationRepository ??= new NotificationRepository(_context);
        public IPartRepository PartRepository
         => _partRepository ??= new PartRepository(_context);

        public IReportRepository ReportRepository
         => _reportRepository ??= new ReportRepository(_context);

        public IOfflineDiagnosticRepository OfflineDiagnosticRepository
            => _offlineDiagnosticRepository ??= new OfflineDiagnosticRepository(_context);

        public ISchedulerEventRepository SchedulerEventRepository
        => _schedulerEventRepository ??= new SchedulerEventRepository(_context);

        public IMobileRepository MobileRepository
            => _mobileRepository ??= new MobileRepository(_context);

        public IEngineerLocationRepository EngineerLocationRepository
            => _engineerLocationRepository ??= new EngineerLocationRepository(_context);


        public IJobClosingDelayRepository JobClosingDelayRepository
            => _jobClosingDelayRepository ??= new JobClosingDelayRepository(_context);

        public ISLARepository SLARepository
            => _slaRepository ??= new SLARepository(_context);

        public IClientContractRepository ClientContractRepository
            => _clientContractRepository ??= new ClientContractRepository(_context);

        public IPMLineRepository PMLineRepository
            => _pmLineRepository ??= new PMLineRepository(_context);
        public IPMVisitRepository PMVisitRepository
            => _pmVisitRepository ??= new PMVisitRepository(_context);
        public IPMGenerationRunRepository PMGenerationRunRepository
            => _pmGenerationRunRepository ??= new PMGenerationRunRepository(_context);  

        public async Task<IDbContextTransaction> BeginTransactionAsync()
        {
            if (_transaction == null)
            {
                _transaction = await _context.Database.BeginTransactionAsync();
            }
            return _transaction;
        }
        public IExecutionStrategy CreateExecutionStrategy()
        {
            return _context.Database.CreateExecutionStrategy();
        }
        public async Task CommitAsync()
        {
            try
            {
                await _context.SaveChangesAsync();

                if (_transaction != null)
                {
                    await _transaction.CommitAsync();
                    _transaction = null;
                }
            }
            catch (Exception)
            {
                if (_transaction != null)
                {
                    await _transaction.RollbackAsync();
                    _transaction = null;
                }
                throw;
            }
        }


        public void Commit()
        {
            try
            {
                if (_transaction != null)
                {
                    _transaction.Commit();
                    _transaction = null;
                }
                else
                {
                    _context.SaveChanges();
                }
            }
            catch
            {
                if (_transaction != null)
                {
                    _transaction.Rollback();
                    _transaction = null;
                }
                throw;
            }
        }
        public async Task<List<Dictionary<string, object>>> ExecuteSqlQueryAsync(string sqlQuery)
        {
            var result = new List<Dictionary<string, object>>();

            using (var command = _context.Database.GetDbConnection().CreateCommand())
            {
                command.CommandText = sqlQuery;
                await _context.Database.OpenConnectionAsync();

                using (var reader = await command.ExecuteReaderAsync())
                {
                    while (await reader.ReadAsync())
                    {
                        var row = new Dictionary<string, object>();

                        for (int i = 0; i < reader.FieldCount; i++)
                        {
                            row.Add(reader.GetName(i), reader.GetValue(i));
                        }

                        result.Add(row);
                    }
                }
            }

            return result;
        }
        public async Task<T> ExecutePPMTransactionAsync<T>(
    Func<Task<T>> operation)
        {
            if (_transaction != null ||
                _context.Database.CurrentTransaction != null)
            {
                throw new InvalidOperationException(
                    "An existing transaction is already active.");
            }

            if (_context.ChangeTracker.HasChanges())
            {
                throw new InvalidOperationException(
                    "Pending changes must be saved before starting " +
                    "a PPM transaction.");
            }

            var strategy = _context.Database.CreateExecutionStrategy();

            try
            {
                return await strategy.ExecuteAsync(async () =>
                {
                    // Each retry must start without entities tracked
                    // from the previous failed attempt.
                    _context.ChangeTracker.Clear();

                    await using var transaction =
                        await _context.Database.BeginTransactionAsync(
                            IsolationLevel.Serializable);

                    var result = await operation();

                    await _context.SaveChangesAsync();

                    try
                    {
                        await transaction.CommitAsync();
                    }
                    catch (Exception ex)
                    {
                        // Do not automatically repeat a create operation
                        // if the database commit result is uncertain.
                        throw new InvalidOperationException(
                            "The transaction result could not be confirmed. " +
                            "Refresh the records before retrying.",
                            ex);
                    }

                    return result;
                });
            }
            finally
            {
                _context.ChangeTracker.Clear();
            }
        }

        public void Dispose()
        {
            if (_transaction != null)
            {
                _transaction.Rollback();
                _transaction = null;
            }
            _context.Dispose();
        }

       
    }
}
