using AutoMapper;
using MultiTenantPlatform.Application.DTOs;
using MultiTenantPlatform.Application.IServices;
using MultiTenantPlatform.Domain.Enums;
using MultiTenantPlatform.Domain.Models.Entities;
using MultiTenantPlatform.Domain.UnitOfWork;

namespace MultiTenantPlatform.Application.Services
{
    public class SampleDataService : ISampleDataService
    {
        private readonly IMapper _mapper;
        private readonly IClientService _clientService;
        private readonly IContactService _contactService;
        private readonly IUserService _userService;
        private readonly IJobService _jobService;
        private readonly IJobTypeService _jobTypeService;
        private readonly IJobSubTypeService _jobSubTypeService;
        private readonly IUnitOfWork _unitOfWork;
        private readonly IMSJobSubtypeService _msjobSubTypeService;
        private readonly IJobMSService _jobMSService;
        private static readonly Random random = new Random();


        public SampleDataService(IClientService clientService,
                                    IContactService contactService,
                                    IUserService userService,
                                    IJobService jobService,
                                    IJobTypeService jobTypeService,
                                    IJobSubTypeService jobSubTypeService,
                                    IMapper mapper,
                                    IUnitOfWork unitOfWork,
                                    IMSJobSubtypeService msjobSubTypeService,
                                    IJobMSService jobMSService
            )


        {
            _clientService = clientService;
            _contactService = contactService;
            _userService = userService;
            _jobService = jobService;
            _jobTypeService = jobTypeService;
            _jobSubTypeService = jobSubTypeService;
            _mapper = mapper;
            _unitOfWork = unitOfWork;
            _msjobSubTypeService = msjobSubTypeService;
            _jobMSService = jobMSService;

        }
        public async Task<IEnumerable<object>> GenerateSampleData(User user)
        {
            var generatedEngineers = await generateEngineers(user);
            var generatedDispatchers = await generateDispatchers(user);
            var generatedClients = await generateClients(user);
            var generatedContacts = await generateContacts(user, generatedClients);
            var generatedCategories = await generateCategories(user);
            var generatedProducts = await generateProducts(generatedCategories, user);
            var generatedJobTypes = await generateJobTypes(user);
            var generatedJobSubTypes = await generateJobSubTypes(user, generatedJobTypes);
            var generatedMaintenanceSheets = await generateMaintenanceSheets(user);
            var generatedMSFields = await generateMSFields(generatedMaintenanceSheets, user);
            var generatedMSSubtypes = await generateMSSubtypes(generatedMaintenanceSheets, generatedJobSubTypes, user);

            var generatedJobs = await generateJobs(user, generatedClients, generatedEngineers, generatedJobTypes, jobCount: 30);
            var generatedAssets = await generateAssets(user, generatedClients);
            var generatedDataList = new List<object>
                {
                    generatedClients,
                    generatedContacts,
                    generatedEngineers,
                    generatedJobTypes,
                    generatedJobSubTypes
                };

            return generatedDataList;
        }
        public async Task GenerateSampleJobs()
        {
            const int companyId = 398;
            const int jobsPerUser = 5;

            var requiredEmails = Enumerable.Range(1, 5)
                .Select(index => $"ukfs{index}@gmail.com")
                .ToHashSet(StringComparer.OrdinalIgnoreCase);

            // Get the five users belonging to Company 1
            var companyUsers = (await _unitOfWork.UserRepository.Where(
                    user =>
                        user.CompanyId == companyId &&
                        requiredEmails.Contains(user.Email)))
                .ToList();

            var foundEmails = companyUsers
                .Select(user => user.Email)
                .ToHashSet(StringComparer.OrdinalIgnoreCase);

            var missingEmails = requiredEmails
                .Where(email => !foundEmails.Contains(email))
                .ToList();

            if (missingEmails.Any())
            {
                throw new InvalidOperationException(
                    $"The following Company 1 users were not found: " +
                    $"{string.Join(", ", missingEmails)}");
            }

            // Existing data required by generateJobs()
            var clients = (await _unitOfWork.ClientRepository.Where(
                    client =>
                        client.CompanyId == companyId &&
                        client.IsActive &&
                        !client.IsDeleted,"Contacts"))
                .ToList();

            if (!clients.Any())
            {
                throw new InvalidOperationException(
                    "Company 1 does not have any active clients.");
            }

            var jobTypes = (await _unitOfWork.JobTypeRepository.Where(
                    jobType =>
                        jobType.CompanyId == companyId &&
                        jobType.IsActive &&
                        !jobType.IsDeleted, "JobSubTypes"))
                .ToList();

            if (!jobTypes.Any())
            {
                throw new InvalidOperationException(
                    "Company 1 does not have any active job types.");
            }

            var engineers = (await _unitOfWork.UserRepository.Where(
                    engineer =>
                        engineer.CompanyId == companyId &&
                        engineer.UserRoleId == (int)UserRoleEnum.Engineer))
                .ToList();

            if (!engineers.Any())
            {
                throw new InvalidOperationException(
                    "Company 1 does not have any engineers.");
            }


            foreach (var user in companyUsers.OrderBy(user => user.Email))
            {
                var generatedJobs = (
                    await generateJobs(
                        user,
                        clients,
                        engineers,
                        jobTypes,
                        jobsPerUser,
                        true
                        ))
                    .ToList();
            }
        }
        private async Task<IEnumerable<Asset>> generateAssets(User user, IEnumerable<Client> clients)
        {
            // First, create asset manufacturers
            var assetManufacturers = new List<AssetManufacturer>
    {
        new AssetManufacturer
        {
            Code = "TRANE",
            Name = "Trane Technologies",
            Description = "A leading manufacturer of HVAC systems and controls.",
            CompanyId = user.CompanyId
        },
        //new AssetManufacturer
        //{
        //    Code = "DAIKIN",
        //    Name = "Daikin Industries",
        //    Description = "A global leader in air conditioning and heating solutions.",
        //    CompanyId = user.CompanyId
        //}
    };

            // Second, create asset types
            var assetTypes = new List<AssetType>
    {
        new AssetType
        {
            Code = "AC_UNIT",
            Name = "Air Conditioner",
            Description = "Cooling unit for residential and commercial use.",
            CompanyId = user.CompanyId,
            CreatedByUserId = user.Id,
            IsMSIncluded = false
        },
        //new AssetType
        //{
        //    Code = "HEAT_PUMP",
        //    Name = "Heat Pump",
        //    Description = "System that provides both heating and cooling.",
        //    CompanyId = user.CompanyId,
        //    CreatedByUserId = user.Id,
        //    IsMSIncluded = false
        //}
    };

            // Persist manufacturers and asset types
            var assetManufacturersAdded = await _unitOfWork.AssetManufacturerRepository.AddRangeAsync(assetManufacturers);
            var assetTypesAdded = await _unitOfWork.AssetTypeRepository.AddRangeAsync(assetTypes);

            // Third, create asset models
            var assetModels = new List<AssetModel>
    {
        new AssetModel
        {
            Code = "TRANE_AC_X100",
            Name = "Trane X100 Air Conditioner",
            Description = "Energy-efficient cooling system for homes and offices.",
            CompanyId = user.CompanyId,
            AssetTypeId = assetTypesAdded.FirstOrDefault(a => a.Code == "AC_UNIT")?.Id,
            AssetType = assetTypesAdded.FirstOrDefault(a => a.Code == "AC_UNIT")
        },
        //new AssetModel
        //{
        //    Code = "DAIKIN_HP_V200",
        //    Name = "Daikin V200 Heat Pump",
        //    Description = "High-performance heat pump for year-round comfort.",
        //    CompanyId = user.CompanyId,
        //    AssetTypeId = assetTypesAdded.FirstOrDefault(a => a.Code == "HEAT_PUMP")?.Id,
        //    AssetType = assetTypesAdded.FirstOrDefault(a => a.Code == "HEAT_PUMP")
        //}
    };

            // Persist asset models
            var assetModelsAdded = await _unitOfWork.AssetModelRepository.AddRangeAsync(assetModels);

            // Fourth, create assets for each client (each client gets two assets)
            var assets = new List<Asset>();

            foreach (var client in clients)
            {
                var acUnitModel = assetModelsAdded.FirstOrDefault(m => m.Code == "TRANE_AC_X100");
                //var heatPumpModel = assetModelsAdded.FirstOrDefault(m => m.Code == "DAIKIN_HP_V200");

                if (acUnitModel != null)
                {
                    assets.Add(new Asset
                    {
                        SerialNo = "Air Conditioner",
                        CompanyId = user.CompanyId,
                        ClientId = client.Id,
                        AssetModelId = acUnitModel.Id,
                        AssetManufacturerId = assetManufacturersAdded.FirstOrDefault(m => m.Code == "TRANE")?.Id ?? 0,
                        AssetTypeId = acUnitModel.AssetTypeId ?? 0,
                        TagNo = $"TAG-{Guid.NewGuid().ToString().Substring(0, 4)}",
                        Quantity = 1,
                        Description = "Installed Trane X100 AC Unit",
                        AssetModel = acUnitModel,
                        AssetManufacturer = assetManufacturersAdded.FirstOrDefault(m => m.Code == "TRANE"),
                        AssetType = acUnitModel.AssetType,
                        Client = client
                    });
                }

                //if (heatPumpModel != null)
                //{
                //    assets.Add(new Asset
                //    {
                //        SerialNo = $"HP-{Guid.NewGuid().ToString().Substring(0, 8)}",
                //        CompanyId = user.CompanyId,
                //        ClientId = client.Id,
                //        AssetModelId = heatPumpModel.Id,
                //        AssetManufacturerId = assetManufacturersAdded.FirstOrDefault(m => m.Code == "DAIKIN")?.Id ?? 0,
                //        AssetTypeId = heatPumpModel.AssetTypeId ?? 0,
                //        SiteId = null, // Can be set later if needed
                //        TagNo = $"TAG-{Guid.NewGuid().ToString().Substring(0, 4)}",
                //        Quantity = 1,
                //        Description = "Installed Daikin V200 Heat Pump",
                //        AssetModel = heatPumpModel,
                //        AssetManufacturer = assetManufacturersAdded.FirstOrDefault(m => m.Code == "DAIKIN"),
                //        AssetType = heatPumpModel.AssetType,
                //        Client = client
                //    });
                //}
            }

            // Persist assets
            var assetsAdded = await _unitOfWork.AssetRepository.AddRangeAsync(assets);

            return assetsAdded;
        }





        private async Task<IEnumerable<Client>> generateClients(User user)
        {
            var clients = new List<Client>
    {
        new Client
        {
            Name = "ClientCell",
            Code = "CLT-001",
            PrimaryContactEmail = "clientcell@gmail.com",
            PrimaryContactPhone = "1234567890",
            Currency = "GBP",
            PrimaryFinancialName = "ClientCell_Financial",
            PrimaryFinancialEmail = "clientcellfinancial@gmail.com",
            CreatedAt = DateTime.Now,
            CompanyId = user.CompanyId,
            Fax = "1234567890",
            CreatedByUserId = user.Id,
            IsActive = true,
            IsDeleted = false,

            AddressLine1 = "12 Colmore Row",
            AddressLine2 = "Colmore Business District",
            City = "Birmingham",
            PostCode = "B3 2QD",
            Latitude = 52.4815,
            Longitude = -1.8998
        },

        new Client
        {
            Name = "Clientex",
            Code = "CLT-002",
            PrimaryContactEmail = "clientex@gmail.com",
            PrimaryContactPhone = "5468940531",
            Currency = "GBP",
            PrimaryFinancialName = "Clientex_Financial",
            PrimaryFinancialEmail = "clientexfinancial@gmail.com",
            CreatedAt = DateTime.Now,
            CompanyId = user.CompanyId,
            CreatedByUserId = user.Id,
            Fax = "5468940531",
            IsActive = true,
            IsDeleted = false,

            AddressLine1 = "45 Broad Street",
            AddressLine2 = "Suite 3",
            City = "Birmingham",
            PostCode = "B1 2HP",
            Latitude = 52.4768,
            Longitude = -1.9082
        },

        new Client
        {
            Name = "Tech Solutions Inc.",
            Code = "CLT-1001",
            PrimaryContactEmail = "john.doe@techsolutions.com",
            PrimaryContactPhone = "+44 121 555 1234",
            Currency = "GBP",
            PrimaryFinancialName = "Jane Smith",
            PrimaryFinancialEmail = "jane.smith@techsolutions.com",
            CreatedAt = DateTime.Now,
            CompanyId = user.CompanyId,
            Fax = "+44 121 555 9876",
            CreatedByUserId = user.Id,
            IsActive = true,
            IsDeleted = false,

            AddressLine1 = "88 New Street",
            AddressLine2 = "Floor 5",
            City = "Birmingham",
            PostCode = "B2 4BA",
            Latitude = 52.4781,
            Longitude = -1.8936
        },

        new Client
        {
            Name = "Global Services Ltd.",
            Code = "CLT-2002",
            PrimaryContactEmail = "alice.johnson@globalservices.com",
            PrimaryContactPhone = "+44 121 555 5555",
            Currency = "GBP",
            PrimaryFinancialName = "Robert Wilson",
            PrimaryFinancialEmail = "robert.wilson@globalservices.com",
            CreatedAt = DateTime.Now,
            CompanyId = user.CompanyId,
            Fax = "+44 121 555 7890",
            CreatedByUserId = user.Id,
            IsActive = true,
            IsDeleted = false,

            AddressLine1 = "150 Digbeth",
            AddressLine2 = "Innovation Centre",
            City = "Birmingham",
            PostCode = "B5 6DR",
            Latitude = 52.4742,
            Longitude = -1.8878
        },

        new Client
        {
            Name = "Big Tech Corporation",
            Code = "CLT-004",
            PrimaryContactEmail = "emily.davis@example.com",
            PrimaryContactPhone = "+44 121 555 8888",
            Currency = "GBP",
            PrimaryFinancialName = "Robert Wilson",
            PrimaryFinancialEmail = "robert.wilson@example.com",
            CreatedAt = DateTime.Now,
            CompanyId = user.CompanyId,
            Fax = "+44 121 555 9999",
            CreatedByUserId = user.Id,
            IsActive = true,
            IsDeleted = false,

            AddressLine1 = "20 Brindleyplace",
            AddressLine2 = "Building 2",
            City = "Birmingham",
            PostCode = "B1 2JB",
            Latitude = 52.4789,
            Longitude = -1.9140
        }
    };

            var dbClients = await _unitOfWork.ClientRepository.AddRangeAsync(clients);

            return dbClients;
        }

        private async Task<IEnumerable<Category>> generateCategories(User user)
        {
            var categories = new List<Category>
            {
        new Category
        {
            Name = "Electrical",
            Description = "Tools and equipment related to electrical installations, maintenance, and repairs",
            Code = "ELEC",
            CreatedAt = DateTime.Now,
            CompanyId = user.CompanyId,
            CreatedByUserId = user.Id,
            IsActive = true,
            IsDeleted = false
        },
        new Category
        {
            Name = "Plumbing",
            Description = "Products used for plumbing services, including pipes, fittings, and tools",
            Code = "PLMB",
            CreatedAt = DateTime.Now,
            CompanyId = user.CompanyId,
            CreatedByUserId = user.Id,
            IsActive = true,
            IsDeleted = false
        },
        new Category
        {
            Name = "Mechanical",
            Description = "Mechanical tools and parts, such as wrenches, sockets, and machinery components",
            Code = "MECH",
            CreatedAt = DateTime.Now,
            CompanyId = user.CompanyId,
            CreatedByUserId = user.Id,
            IsActive = true,
            IsDeleted = false
        },

    };

            var createdCategories = await _unitOfWork.CategoryRepository.AddRangeAsync(categories);
            return createdCategories;
        }
        private async Task<IEnumerable<Product>> generateProducts(IEnumerable<Category> categories, User user)
        {
            var products = new List<Product>
                {
                    new Product
                    {
                        Id = 0,
                        Name = "Air Conditioning Unit",
                        Description = "Split-type air conditioning unit for cooling and heating",
                        Code = "ACU001",
                        StandardPrice = 500.00,
                        JobPrice = 550.00,
                        SerialControlled = true,
                        CategoryId =  categories.FirstOrDefault(c => c.Code == "ELEC" && c.CompanyId == user.CompanyId).Id ,
                        Brand = "Daikin",
                        CompanyId = user.CompanyId,
                        CreatedAt = DateTime.Now,
                        CreatedByUserId = user.Id,
                        IsActive = true,
                        IsDeleted = false
                    },
                    new Product
                    {
                        Id = 0,
                        Name = "Circuit Breaker",
                        Description = "Electrical safety device used to protect circuits",
                        Code = "CBR002",
                        StandardPrice = 30.00,
                        JobPrice = 35.00,
                        SerialControlled = false,
                        CategoryId = categories.FirstOrDefault(c => c.Code == "ELEC" && c.CompanyId == user.CompanyId).Id,
                        Brand = "Schneider Electric",
                        CompanyId = user.CompanyId,
                        CreatedAt = DateTime.Now,
                        CreatedByUserId = user.Id,
                        IsActive = true,
                        IsDeleted = false
                    },
                    new Product
                    {
                        Id = 0,
                        Name = "Pipe Wrench",
                        Description = "Adjustable wrench used for gripping and turning pipes",
                        Code = "PWR003",
                        StandardPrice = 25.00,
                        JobPrice = 28.00,
                        SerialControlled = false,
                        CategoryId = categories.FirstOrDefault(c => c.Code == "ELEC" && c.CompanyId == user.CompanyId).Id,
                        Brand = "Ridgid",
                        CompanyId = user.CompanyId,
                        CreatedAt = DateTime.Now,
                        CreatedByUserId = user.Id,
                        IsActive = true,
                        IsDeleted = false
                    },
                    new Product
                    {
                        Id = 0,
                        Name = "Safety Gloves",
                        Description = "Protective gloves used to ensure safety during operations",
                        Code = "SGV004",
                        StandardPrice = 5.00,
                        JobPrice = 6.00,
                        SerialControlled = false,
                        CategoryId = categories.FirstOrDefault(c => c.Code == "ELEC" && c.CompanyId == user.CompanyId).Id,
                        Brand = "3M",
                        CompanyId = user.CompanyId,
                        CreatedAt = DateTime.Now,
                        CreatedByUserId = user.Id,
                        IsActive = true,
                        IsDeleted = false
                    },
                    new Product
                    {
                        Id = 0,
                        Name = "Multimeter",
                        Description = "Device used to measure electrical properties like voltage and current",
                        Code = "MMT005",
                        StandardPrice = 40.00,
                        JobPrice = 45.00,
                        SerialControlled = true,
                        CategoryId = categories.FirstOrDefault(c => c.Code == "ELEC" && c.CompanyId == user.CompanyId).Id,
                        Brand = "Fluke",
                        CompanyId = user.CompanyId,
                        CreatedAt = DateTime.Now,
                        CreatedByUserId = user.Id,
                        IsActive = true,
                        IsDeleted = false
                    }
                };

            var createdProducts = await _unitOfWork.ProductRepository.AddRangeAsync(products);
            return createdProducts;
        }

        private async Task<IEnumerable<MaintenanceSheet>> generateMaintenanceSheets(User user)
        {
            try
            {
                var maintenanceSheets = new List<MaintenanceSheet>
             {
                 //new MaintenanceSheet
                 //{
                 //    Id= 0,
                 //    Name = "HVAC Routine Check",
                 //    Description = "Routine maintenance checklist for HVAC systems",
                 //    IsMandatory = false,
                 //    VisibleOn = "Before Travel",
                 //    LastModifiedOn = DateTime.Now,
                 //    PreviousId = null,
                 //    CompanyId = user.CompanyId,
                 //    CreatedAt = DateTime.Now,
                 //    CreatedByUserId = user.Id,
                 //    IsActive = true,
                 //    IsDeleted = false
                 //},
                 new MaintenanceSheet
                 {
                     Id = 0,
                     Name = "Electrical Safety Inspection",
                     Description = "Checklist for inspecting electrical safety compliance",
                     IsMandatory = false,
                     VisibleOn = "During Work",
                     LastModifiedOn = DateTime.Now,
                     PreviousId = null,
                     CompanyId = user.CompanyId,
                     CreatedAt = DateTime.Now,
                     CreatedByUserId = user.Id,
                     IsActive = true,
                     IsDeleted = false
                 },
                 //new MaintenanceSheet
                 //{
                 //    Id = 0,
                 //    Name = "Plumbing System Maintenance",
                 //    Description = "Regular maintenance tasks for plumbing systems",
                 //    IsMandatory = false,
                 //    VisibleOn = "Before Work",
                 //    LastModifiedOn = DateTime.Now,
                 //    PreviousId = null,
                 //    CompanyId = user.CompanyId,
                 //    CreatedAt = DateTime.Now,
                 //    CreatedByUserId = user.Id,
                 //    IsActive = true,
                 //    IsDeleted = false
                 //},
                 //new MaintenanceSheet
                 //{
                 //     Id= 0,
                 //    Name = "Fire Safety Equipment Check",
                 //    Description = "Routine check of fire safety equipment, such as extinguishers and alarms",
                 //    IsMandatory = false,
                 //    VisibleOn = "On Close",
                 //    LastModifiedOn = DateTime.Now,
                 //    PreviousId = null,
                 //    CompanyId = user.CompanyId,
                 //    CreatedAt = DateTime.Now,
                 //    CreatedByUserId = user.Id,
                 //    IsActive = true,
                 //    IsDeleted = false
                 //},
                 //new MaintenanceSheet
                 //{
                 //     Id= 0,
                 //    Name = "Renewable Energy System Maintenance",
                 //    Description = "Maintenance tasks for solar panels, wind turbines, and other renewable energy systems",
                 //    IsMandatory = false,
                 //    VisibleOn = "During Work",
                 //    LastModifiedOn = DateTime.Now,
                 //    PreviousId = null,
                 //    CompanyId = user.CompanyId,
                 //    CreatedAt = DateTime.Now,
                 //    CreatedByUserId = user.Id,
                 //    IsActive = true,
                 //    IsDeleted = false

                 //},
                  new MaintenanceSheet
                 {
                      Id= 0,
                     Name = "Field Service Equipment Inspection",
                     Description = "Field Service Equipment Inspection",
                     IsMandatory = false,
                     VisibleOn = "During Work",
                     LastModifiedOn = DateTime.Now,
                     PreviousId = null,
                     CompanyId = user.CompanyId,
                     CreatedAt = DateTime.Now,
                     CreatedByUserId = user.Id,
                     IsActive = true,
                     IsDeleted = false
                 }
             };

                var createdMaintenanceSheets = await _unitOfWork.MSRepository.AddRangeAsync(maintenanceSheets);
                return createdMaintenanceSheets;
            }
            catch (Exception ex)
            {
                throw ex;
            }
        }
        private async Task<IEnumerable<MSJobSubType>> generateMSSubtypes(IEnumerable<MaintenanceSheet> maintenanceSheets, IEnumerable<JobSubTypeDto> jobSubTypes, User user)
        {
            var msJobSubtypes = new List<MSJobSubType>();

            foreach (var maintenanceSheet in maintenanceSheets)
            {
                foreach (var jobSubType in jobSubTypes)
                {
                    msJobSubtypes.Add(new MSJobSubType
                    {
                        Id = 0,
                        JobSubTypeId = jobSubType.Id,
                        MaintenanceSheetId = maintenanceSheet.Id,
                        CreatedAt = DateTime.Now,
                        CreatedByUserId = user.Id,
                        IsActive = true,
                        IsDeleted = false
                    });
                }
            }

            var createdMSSubtypes = await _unitOfWork.MSJobSubTypeRepository.AddRangeAsync(msJobSubtypes);
            return createdMSSubtypes;
        }


        private async Task<IEnumerable<MSField>> generateMSFields(IEnumerable<MaintenanceSheet> maintenanceSheets, User user)
        {
            try
            {
                var msFields = new List<MSField>();

                foreach (var sheet in maintenanceSheets)
                {
                    // Customize fields based on MaintenanceSheet properties
                    if (sheet.Name == "HVAC Routine Check")
                    {
                        msFields.AddRange(new List<MSField>
    {
        new MSField
        {
            Id = 0,
            Name = "Check Air Filters",
            Description = "Confirm that all air filters are clean and replaced if necessary",
            Order = 1,
            IsRequired = true,
            InitialValue = null,
            ShowIfEmpty = true,
            ShowComment = false,
            LastModifiedOn = DateTime.Now,
            PreviousId = null,
            MaintenanceSheetId = sheet.Id,
            MSFieldTypeId = 5, // Checkbox
            CreatedAt = DateTime.Now,
            CreatedByUserId = user.Id,
            IsActive = true,
            IsDeleted = false
        },
        new MSField
        {
            Id = 0,
            Name = "Inspect HVAC System",
            Description = "General inspection of the HVAC system components",
            Order = 2,
            IsRequired = false,
            InitialValue = "OK,Needs Repair,  ",
            ShowIfEmpty = false,
            ShowComment = true,
            LastModifiedOn = DateTime.Now,
            PreviousId = null,
            MaintenanceSheetId = sheet.Id,
            MSFieldTypeId = 4, // Dropdown
            CreatedAt = DateTime.Now,
            CreatedByUserId = user.Id,
            IsActive = true,
            IsDeleted = false
        }
    });
                    }
                    else if (sheet.Name == "Electrical Safety Inspection")
                    {
                        msFields.AddRange(new List<MSField>
                    {
                        // Header (1)
                        new MSField
                        {
                            Id = 0,
                            Name = "Electrical Safety Inspection Checklist",
                            Description = "Ensure all electrical components meet safety standards.",
                            Order = 1,
                            IsRequired = false,
                        InitialValue = null,
                            ShowIfEmpty = true,
                            ShowComment = false,
                            LastModifiedOn = DateTime.Now,
                            PreviousId = null,
                            MaintenanceSheetId = sheet.Id,
                            MSFieldTypeId = 1, // Header
                            CreatedAt = DateTime.Now,
                            CreatedByUserId = user.Id,
                            IsActive = true,
                            IsDeleted = false
                        },

                        // Textboxes (4)
                        new MSField
                        {
                            Id = 0,
                            Name = "Main Electrical Panel Condition",
                            Description = "Describe the condition of the main electrical panel.",
                            Order = 2,
                            IsRequired = true,
                            InitialValue = null,
                            ShowIfEmpty = true,
                            ShowComment = true,
                            LastModifiedOn = DateTime.Now,
                            PreviousId = null,
                            MaintenanceSheetId = sheet.Id,
                            MSFieldTypeId = 3, // Textbox
                            CreatedAt = DateTime.Now,
                            CreatedByUserId = user.Id,
                            IsActive = true,
                            IsDeleted = false
                        },
                        new MSField
                        {
                            Id = 0,
                            Name = "Wiring and Cable Inspection",
                            Description = "Document any visible damage or wear on wiring and cables.",
                            Order = 3,
                            IsRequired = true,
                            InitialValue = null,
                            ShowIfEmpty = true,
                            ShowComment = true,
                            LastModifiedOn = DateTime.Now,
                            PreviousId = null,
                            MaintenanceSheetId = sheet.Id,
                            MSFieldTypeId = 3, // Textbox
                            CreatedAt = DateTime.Now,
                            CreatedByUserId = user.Id,
                            IsActive = true,
                            IsDeleted = false
                        },
                        new MSField
                        {
                            Id = 0,
                            Name = "Grounding and Earthing Condition",
                            Description = "Enter details about the grounding and earthing setup.",
                            Order = 4,
                            IsRequired = true,
                            InitialValue = null,
                            ShowIfEmpty = true,
                            ShowComment = true,
                            LastModifiedOn = DateTime.Now,
                            PreviousId = null,
                            MaintenanceSheetId = sheet.Id,
                            MSFieldTypeId = 3, // Textbox
                            CreatedAt = DateTime.Now,
                            CreatedByUserId = user.Id,
                            IsActive = true,
                            IsDeleted = false
                        },
                        new MSField
                        {
                            Id = 0,
                            Name = "Emergency Power Source Status",
                            Description = "Specify the status of backup power sources (e.g., generators, UPS).",
                            Order = 5,
                            IsRequired = true,
                            InitialValue = null,
                            ShowIfEmpty = true,
                            ShowComment = true,
                            LastModifiedOn = DateTime.Now,
                            PreviousId = null,
                            MaintenanceSheetId = sheet.Id,
                            MSFieldTypeId = 3, // Textbox
                            CreatedAt = DateTime.Now,
                            CreatedByUserId = user.Id,
                            IsActive = true,
                            IsDeleted = false
                        },

                        // Dropdowns (2)
                        new MSField
                        {
                            Id = 0,
                            Name = "Compliance with Electrical Codes",
                            Description = "Select whether the electrical setup complies with regulations.",
                            Order = 6,
                            IsRequired = true,
                            InitialValue = "Fully Compliant,Minor Non-Compliance,Major Non-Compliance,Critical Violation,Not Assessed",
                            ShowIfEmpty = true,
                            ShowComment = false,
                            LastModifiedOn = DateTime.Now,
                            PreviousId = null,
                            MaintenanceSheetId = sheet.Id,
                            MSFieldTypeId = 4, // Dropdown
                            CreatedAt = DateTime.Now,
                            CreatedByUserId = user.Id,
                            IsActive = true,
                            IsDeleted = false
                        },
                        new MSField
                        {
                            Id = 0,
                            Name = "Inspection Urgency Level",
                            Description = "Select the urgency level of any identified issues.",
                            Order = 7,
                            IsRequired = true,
                            InitialValue = "Immediate Action Required,High Priority (Fix within 24 Hours),Medium Priority (Fix within a Week),Low Priority (Fix during Scheduled Maintenance),No Issues Found",
                            ShowIfEmpty = true,
                            ShowComment = false,
                            LastModifiedOn = DateTime.Now,
                            PreviousId = null,
                            MaintenanceSheetId = sheet.Id,
                            MSFieldTypeId = 4, // Dropdown
                            CreatedAt = DateTime.Now,
                            CreatedByUserId = user.Id,
                            IsActive = true,
                            IsDeleted = false
                        },

                        // Checkboxes (3)
                        new MSField
                        {
                            Id = 0,
                            Name = "Circuit Breakers Functioning",
                            Description = "Check if all circuit breakers are operational.",
                            Order = 8,
                            IsRequired = true,
                            InitialValue = null,
                            ShowIfEmpty = true,
                            ShowComment = false,
                            LastModifiedOn = DateTime.Now,
                            PreviousId = null,
                            MaintenanceSheetId = sheet.Id,
                            MSFieldTypeId = 5, // Checkbox
                            CreatedAt = DateTime.Now,
                            CreatedByUserId = user.Id,
                            IsActive = true,
                            IsDeleted = false
                        },
                        new MSField
                        {
                            Id = 0,
                            Name = "GFCI Outlets Tested",
                            Description = "Verify if GFCI outlets are functioning properly.",
                            Order = 9,
                            IsRequired = true,
                            InitialValue = null,
                            ShowIfEmpty = true,
                            ShowComment = false,
                            LastModifiedOn = DateTime.Now,
                            PreviousId = null,
                            MaintenanceSheetId = sheet.Id,
                            MSFieldTypeId = 5, // Checkbox
                            CreatedAt = DateTime.Now,
                            CreatedByUserId = user.Id,
                            IsActive = true,
                            IsDeleted = false
                        },
                        new MSField
                        {
                            Id = 0,
                            Name = "Emergency Exit Signs Functional",
                            Description = "Confirm that emergency exit signs are properly lit and working.",
                            Order = 10,
                            IsRequired = true,
                            InitialValue = null,
                            ShowIfEmpty = true,
                            ShowComment = false,
                            LastModifiedOn = DateTime.Now,
                            PreviousId = null,
                            MaintenanceSheetId = sheet.Id,
                            MSFieldTypeId = 5, // Checkbox
                            CreatedAt = DateTime.Now,
                            CreatedByUserId = user.Id,
                            IsActive = true,
                            IsDeleted = false
                        }
                     });
                    }

                    else if (sheet.Name == "Field Service Equipment Inspection")
                    {
                        msFields.AddRange(new List<MSField>
                        {
                            // Header (1)
                            new MSField
                            {
                                Id = 0,
                                Name = "Field Service Equipment Inspection Checklist",
                                Description = "Ensure all field equipment is inspected and serviced properly.",
                                Order = 1,
                                IsRequired = false,
                                InitialValue = null,
                                ShowIfEmpty = true,
                                ShowComment = false,
                                LastModifiedOn = DateTime.Now,
                                PreviousId = null,
                                MaintenanceSheetId = sheet.Id,
                                MSFieldTypeId = 1, // Header
                                CreatedAt = DateTime.Now,
                                CreatedByUserId = user.Id,
                                IsActive = true,
                                IsDeleted = false
                            },

                            // Textboxes (4)
                            new MSField
                            {
                                Id = 0,
                                Name = "Equipment Condition Overview",
                                Description = "Provide a general assessment of the equipment's condition.",
                                Order = 2,
                                IsRequired = true,
                                InitialValue = null,
                                ShowIfEmpty = true,
                                ShowComment = true,
                                LastModifiedOn = DateTime.Now,
                                PreviousId = null,
                                MaintenanceSheetId = sheet.Id,
                                MSFieldTypeId = 3, // Textbox
                                CreatedAt = DateTime.Now,
                                CreatedByUserId = user.Id,
                                IsActive = true,
                                IsDeleted = false
                            },
                            new MSField
                            {
                                Id = 0,
                                Name = "Last Maintenance Performed",
                                Description = "Enter the last maintenance date and details.",
                                Order = 3,
                                IsRequired = true,
                                InitialValue = null,
                                ShowIfEmpty = true,
                                ShowComment = true,
                                LastModifiedOn = DateTime.Now,
                                PreviousId = null,
                                MaintenanceSheetId = sheet.Id,
                                MSFieldTypeId = 3, // Textbox
                                CreatedAt = DateTime.Now,
                                CreatedByUserId = user.Id,
                                IsActive = true,
                                IsDeleted = false
                            },
                            new MSField
                            {
                                Id = 0,
                                Name = "Notable Issues Identified",
                                Description = "Describe any problems or issues found during the inspection.",
                                Order = 4,
                                IsRequired = true,
                                InitialValue = null,
                                ShowIfEmpty = true,
                                ShowComment = true,
                                LastModifiedOn = DateTime.Now,
                                PreviousId = null,
                                MaintenanceSheetId = sheet.Id,
                                MSFieldTypeId = 3, // Textbox
                                CreatedAt = DateTime.Now,
                                CreatedByUserId = user.Id,
                                IsActive = true,
                                IsDeleted = false
                            },
                            new MSField
                            {
                                Id = 0,
                                Name = "Recommended Actions",
                                Description = "Suggest any required repairs, replacements, or follow-up maintenance.",
                                Order = 5,
                                IsRequired = true,
                                InitialValue = null,
                                ShowIfEmpty = true,
                                ShowComment = true,
                                LastModifiedOn = DateTime.Now,
                                PreviousId = null,
                                MaintenanceSheetId = sheet.Id,
                                MSFieldTypeId = 3, // Textbox
                                CreatedAt = DateTime.Now,
                                CreatedByUserId = user.Id,
                                IsActive = true,
                                IsDeleted = false
                            },

                            // Dropdowns (2)
                            new MSField
                            {
                                Id = 0,
                                Name = "Overall Equipment Status",
                                Description = "Select the overall status of the equipment.",
                                Order = 6,
                                IsRequired = true,
                                InitialValue = "Operational,Needs Maintenance,Requires Immediate Repair,Non-Functional,Decommissioned,Under Review",
                                ShowIfEmpty = true,
                                ShowComment = false,
                                LastModifiedOn = DateTime.Now,
                                PreviousId = null,
                                MaintenanceSheetId = sheet.Id,
                                MSFieldTypeId = 4, // Dropdown
                                CreatedAt = DateTime.Now,
                                CreatedByUserId = user.Id,
                                IsActive = true,
                                IsDeleted = false
                            },
                            new MSField
                            {
                                Id = 0,
                                Name = "Urgency Level for Repairs",
                                Description = "Select the urgency level of required repairs.",
                                Order = 7,
                                IsRequired = true,
                                InitialValue = "Critical (Immediate Action),High (Within 24 Hours),Medium (Within a Week),Low (Scheduled Maintenance),No Repairs Needed",
                                ShowIfEmpty = true,
                                ShowComment = false,
                                LastModifiedOn = DateTime.Now,
                                PreviousId = null,
                                MaintenanceSheetId = sheet.Id,
                                MSFieldTypeId = 4, // Dropdown
                                CreatedAt = DateTime.Now,
                                CreatedByUserId = user.Id,
                                IsActive = true,
                                IsDeleted = false
                            },

                            // Checkboxes (3)
                            new MSField
                            {
                                Id = 0,
                                Name = "Power Supply Checked",
                                Description = "Confirm that the equipment power supply is stable and functioning.",
                                Order = 8,
                                IsRequired = true,
                                InitialValue = null,
                                ShowIfEmpty = true,
                                ShowComment = false,
                                LastModifiedOn = DateTime.Now,
                                PreviousId = null,
                                MaintenanceSheetId = sheet.Id,
                                MSFieldTypeId = 5, // Checkbox
                                CreatedAt = DateTime.Now,
                                CreatedByUserId = user.Id,
                                IsActive = true,
                                IsDeleted = false
                            },
                            new MSField
                            {
                                Id = 0,
                                Name = "Safety Features Tested",
                                Description = "Verify that all safety mechanisms are working properly.",
                                Order = 9,
                                IsRequired = true,
                                InitialValue = null,
                                ShowIfEmpty = true,
                                ShowComment = false,
                                LastModifiedOn = DateTime.Now,
                                PreviousId = null,
                                MaintenanceSheetId = sheet.Id,
                                MSFieldTypeId = 5, // Checkbox
                                CreatedAt = DateTime.Now,
                                CreatedByUserId = user.Id,
                                IsActive = true,
                                IsDeleted = false
                            },
                            new MSField
                            {
                                Id = 0,
                                Name = "Calibration Performed",
                                Description = "Confirm if calibration has been completed (if applicable).",
                                Order = 10,
                                IsRequired = true,
                                InitialValue = null,
                                ShowIfEmpty = true,
                                ShowComment = false,
                                LastModifiedOn = DateTime.Now,
                                PreviousId = null,
                                MaintenanceSheetId = sheet.Id,
                                MSFieldTypeId = 5, // Checkbox
                                CreatedAt = DateTime.Now,
                                CreatedByUserId = user.Id,
                                IsActive = true,
                                IsDeleted = false
                            }
                        });
                    }

                    else if (sheet.Name == "Plumbing System Maintenance")
                    {
                        msFields.AddRange(new List<MSField>
    {
        new MSField
        {
            Id = 0,
            Name = "Inspect Pipes",
            Description = "Check for any leaks or damages in the piping system",
            Order = 1,
            IsRequired = true,
            InitialValue = null,
            ShowIfEmpty = true,
            ShowComment = false,
            LastModifiedOn = DateTime.Now,
            PreviousId = null,
            MaintenanceSheetId = sheet.Id,
            MSFieldTypeId = 5, // Checkbox
            CreatedAt = DateTime.Now,
            CreatedByUserId = user.Id,
            IsActive = true,
            IsDeleted = false
        },
        new MSField
        {
            Id = 0,
            Name = "Water Pressure Test",
            Description = "Record the results of the water pressure test",
            Order = 2,
            IsRequired = false,
            InitialValue = null,
            ShowIfEmpty = true,
            ShowComment = true,
            LastModifiedOn = DateTime.Now,
            PreviousId = null,
            MaintenanceSheetId = sheet.Id,
            MSFieldTypeId = 3, // Textbox
            CreatedAt = DateTime.Now,
            CreatedByUserId = user.Id,
            IsActive = true,
            IsDeleted = false
        }
    });
                    }
                    else if (sheet.Name == "Fire Safety Equipment Check")
                    {
                        msFields.AddRange(new List<MSField>
    {
        new MSField
        {
            Id = 0,
            Name = "Check Fire Extinguishers",
            Description = "Ensure all fire extinguishers are in good working condition",
            Order = 1,
            IsRequired = true,
            InitialValue = null,
            ShowIfEmpty = true,
            ShowComment = false,
            LastModifiedOn = DateTime.Now,
            PreviousId = null,
            MaintenanceSheetId = sheet.Id,
            MSFieldTypeId = 5, // Checkbox
            CreatedAt = DateTime.Now,
            CreatedByUserId = user.Id,
            IsActive = true,
            IsDeleted = false
        },
        new MSField
        {
            Id = 0,
            Name = "Test Fire Alarms",
            Description = "Conduct a test of all fire alarms and smoke detectors",
            Order = 2,
            IsRequired = true,
            InitialValue = null,
            ShowIfEmpty = true,
            ShowComment = true,
            LastModifiedOn = DateTime.Now,
            PreviousId = null,
            MaintenanceSheetId = sheet.Id,
            MSFieldTypeId = 5, // Checkbox
            CreatedAt = DateTime.Now,
            CreatedByUserId = user.Id,
            IsActive = true,
            IsDeleted = false
        },
        new MSField
        {
            Id = 0,
            Name = "Fire Safety Report",
            Description = "Enter any observations or issues found during the fire safety check",
            Order = 3,
            IsRequired = false,
            InitialValue = null,
            ShowIfEmpty = true,
            ShowComment = true,
            LastModifiedOn = DateTime.Now,
            PreviousId = null,
            MaintenanceSheetId = sheet.Id,
            MSFieldTypeId = 3, // Textbox
            CreatedAt = DateTime.Now,
            CreatedByUserId = user.Id,
            IsActive = true,
            IsDeleted = false
        }
    });
                    }
                    else if (sheet.Name == "Renewable Energy System Maintenance")
                    {
                        msFields.AddRange(new List<MSField>
    {
        new MSField
        {
            Id = 0,
            Name = "Inspect Solar Panels",
            Description = "Check the condition and cleanliness of all solar panels",
            Order = 1,
            IsRequired = true,
            InitialValue = null,
            ShowIfEmpty = true,
            ShowComment = false,
            LastModifiedOn = DateTime.Now,
            PreviousId = null,
            MaintenanceSheetId = sheet.Id,
            MSFieldTypeId = 5, // Checkbox
            CreatedAt = DateTime.Now,
            CreatedByUserId = user.Id,
            IsActive = true,
            IsDeleted = false
        },
        new MSField
        {
            Id = 0,
            Name = "Check Inverter Status",
            Description = "Ensure the inverter is operating correctly and report any faults",
            Order = 2,
            IsRequired = true,
            InitialValue = null,
            ShowIfEmpty = true,
            ShowComment = false,
            LastModifiedOn = DateTime.Now,
            PreviousId = null,
            MaintenanceSheetId = sheet.Id,
            MSFieldTypeId = 5, // Checkbox
            CreatedAt = DateTime.Now,
            CreatedByUserId = user.Id,
            IsActive = true,
            IsDeleted = false
        },
        new MSField
        {
            Id = 0,
            Name = "Record Energy Output",
            Description = "Log the energy output readings for the renewable energy system",
            Order = 3,
            IsRequired = false,
            InitialValue = null,
            ShowIfEmpty = true,
            ShowComment = true,
            LastModifiedOn = DateTime.Now,
            PreviousId = null,
            MaintenanceSheetId = sheet.Id,
            MSFieldTypeId = 3, // Textbox
            CreatedAt = DateTime.Now,
            CreatedByUserId = user.Id,
            IsActive = true,
            IsDeleted = false
        }
    });
                    }
                }

                var createdFields = await _unitOfWork.MSFieldRepository.AddRangeAsync(msFields);
                return createdFields;
            }
            catch (Exception ex)
            {
                throw ex;
            }
        }



        private async Task<IEnumerable<Contact>> generateContacts(User user, IEnumerable<Client> clients)
        {
            var contacts = new List<Contact>
            {
                new Contact
                {
                    ClientId = clients.FirstOrDefault(x => x.Name == "ClientCell").Id,
                    Name = "ContactCell",
                    Email = "contactcell@gmail.com",
                    Phone = "1234567890",
                    ContactType="PRIMARY"
                },
                new Contact
                {
                    ClientId = clients.FirstOrDefault(x => x.Name == "Clientex").Id,
                    Name = "Contactex",
                    Email = "contactex@gmail.com",
                    Phone = "5468940531",
                    ContactType="PRIMARY"

                },
            new Contact
                    {
                        ClientId = clients.FirstOrDefault(x => x.Name == "Tech Solutions Inc.").Id,
                        Name = "John Doe",
                        Email = "john.doe@techsolutions.com",
                        Phone = "+1 (555) 123-4567",
                        ContactType = "PRIMARY"
                    },


                            new Contact
                            {
                                ClientId = clients.FirstOrDefault(x => x.Name == "Global Services Ltd.").Id,
                                Name = "Alice Johnson",
                                Email = "alice.johnson@globalservices.com",
                                Phone = "+1 (555) 555-5555",
                               
                                ContactType = "PRIMARY"
                            }
                            ,
                                           new Contact
                            {
                                ClientId = clients.FirstOrDefault(x => x.Name == "Big Tech Corporation").Id,
                                Name = "Emily Davis",
                                Email = "emily.davis@example.com",
                                Phone = "555-555-5555",
                                ContactType = "PRIMARY"
}

            };



            var dbContacts = await _unitOfWork.ContactRepository.AddRangeAsync(contacts);
            return dbContacts;
        }

        private async Task<IEnumerable<User>> generateEngineers(User user)
        {
            var engineers = new List<User>
            {

                 new User
                    {
                    Initials = "Eng",
                    FirstName = user.FirstName,
                    LastName = user.LastName+" "+"Engineer",
                    Email = user.Email,
                    Phone = user.Phone,
                    IsConfirmed = true,
                    UserRoleId=(int)UserRoleEnum.Engineer,
                    GeneratedPassword = user.GeneratedPassword,
                    PasswordHash = user.PasswordHash,
                    ModifiedDate = DateTime.Now,
                    CompanyId = user.CompanyId,
                    CreatedByUserId = user.Id,
                },
                new User
                {
                    Initials = "ADE",
                    FirstName = "Andrew",
                    LastName = "Engineer",
                    Email = "eng1@gmail.com",
                    Phone = "1234567890",
                    IsConfirmed = true,
                    UserRoleId=(int)UserRoleEnum.Engineer,
                    PasswordHash = "1234567890",
                    ModifiedDate = DateTime.Now,
                    CompanyId = user.CompanyId,
                    CreatedByUserId = user.Id,


                },
                new User
                {
                    Initials = "JE",
                    FirstName = "Jim",
                    LastName = "Engineer",
                    Email = "eng2@gmail.com",
                    Phone = "5468940531",
                    UserRoleId=(int)UserRoleEnum.Engineer,
                    PasswordHash = "1234567890",
                    ModifiedDate = DateTime.Now,
                    CompanyId = user.CompanyId,
                    CreatedByUserId = user.Id,
                },
                new User
                {
                    Initials = "JD",
                    FirstName = "Jane",
                    LastName = "Doe",
                    Email = "jane.doe@afsgo.com",
                    Phone = "5559876543",
                    UserRoleId = (int)UserRoleEnum.Engineer,
                    PasswordHash = "1234567890",
                    ModifiedDate = DateTime.Now,
                    CompanyId = user.CompanyId,
                    CreatedByUserId = user.Id
                },



            };
            var dbEngineers = await _unitOfWork.UserRepository.AddRangeAsync(engineers);

            return dbEngineers;
        }
        private async Task<IEnumerable<User>> generateDispatchers(User user)
        {
            var dispatchers = new List<User>
            {
                     new User
                    {
                        Initials = "DU",
                        FirstName = "Dispatcher",
                        LastName = "Smith",
                        Email = "dispatcher.smith@afsgo.com",
                        Phone = "555-987-6543",
                        UserRoleId = (int)UserRoleEnum.Dispatcher,
                        PasswordHash = "1234567890",
                        ModifiedDate = DateTime.Now,
                        CompanyId = user.CompanyId,
                        CreatedByUserId = user.Id
                    }

            };
            var dbDispatchers = await _unitOfWork.UserRepository.AddRangeAsync(dispatchers);

            return dbDispatchers;
        }
        private async Task<IEnumerable<JobType>> generateJobTypes(User user)
        {
            var jobTypes = new List<JobType>
            {
                new JobType
                {
                    Name = "Installation",

                    CreatedAt = DateTime.Now,
                    CompanyId = user.CompanyId,
                    CreatedByUserId = user.Id,
                    IsActive = true,
                    IsDeleted = false
                },
                new JobType
                {
                    Name = "Maintenance",
                    CreatedAt = DateTime.Now,
                    CompanyId = user.CompanyId,
                    CreatedByUserId = user.Id,
                    IsActive = true,
                    IsDeleted = false
                }
            };

            var dbJobType = await _unitOfWork.JobTypeRepository.AddRangeAsync(jobTypes);

            return dbJobType;

        }
        private async Task<IEnumerable<JobSubTypeDto>> generateJobSubTypes(User user, IEnumerable<JobType> jobTypes)
        {
            var jobSubTypes = new List<JobSubType>();

            var installationJobType = jobTypes.FirstOrDefault(x => x.Name == "Installation");
            var maintenanceJobType = jobTypes.FirstOrDefault(x => x.Name == "Maintenance");

            if (installationJobType != null)
            {
                var installationSubTypes = new List<string>
                {
                    "HVAC",
                    "Freezer",
                    "Fridge",
                    "Furnace"
                };

                jobSubTypes.AddRange(installationSubTypes.Select(subTypeName => new JobSubType
                {
                    Name = subTypeName,
                    JobTypeId = installationJobType.Id,
                    CreatedAt = DateTime.Now,
                    CompanyId = user.CompanyId,
                    CreatedByUserId = user.Id,
                    IsActive = true,
                    IsDeleted = false
                }));
            }

            if (maintenanceJobType != null)
            {
                var maintenanceSubTypes = new List<string>
                        {
                            "Cleaning",
                            "Keeping",
                            "Testing",
                            "Fixing"
                        };

                jobSubTypes.AddRange(maintenanceSubTypes.Select(subTypeName => new JobSubType
                {
                    Name = subTypeName,
                    JobTypeId = maintenanceJobType.Id,
                    CreatedAt = DateTime.Now,
                    CompanyId = user.CompanyId,
                    CreatedByUserId = user.Id,
                    IsActive = true,
                    IsDeleted = false
                }));
            }

            var subtypes = await _jobSubTypeService.AddRangeAsync(_mapper.Map<IEnumerable<JobSubTypeDto>>(jobSubTypes));

            return subtypes;
        }

        private async Task<IEnumerable<Job>> generateJobs(User user, IEnumerable<Client> clients, IEnumerable<User> engineers, IEnumerable<JobType> jobTypes, int? jobCount = 30, bool isSampleJobs = false)
        {
            List<JobStatusEnum> statusList = new List<JobStatusEnum>()
    {
        JobStatusEnum.OPEN,
        JobStatusEnum.CLOSED,
        JobStatusEnum.RESOLVED,
        JobStatusEnum.ASSIGNED,
        JobStatusEnum.CANCELLED
    };

            List<JobPriorityEnum> priorityList = new List<JobPriorityEnum>()
    {
        JobPriorityEnum.LOW,
        JobPriorityEnum.MEDIUM,
        JobPriorityEnum.HIGH,
    };

            List<string> descriptionList = new List<string>() {
        "Install and configure new security system in commercial building. This will include running cables, mounting cameras, and programming the system to meet the client's needs.",
        "Install and set up a new server for a small business. This will involve physically installing the server in the designated location, configuring the network settings, and installing any necessary software.",
        "Install and test a new HVAC system in a residential home. This will involve properly sizing the system for the home, installing the equipment, and ensuring that it is functioning correctly.",
        "Perform routine maintenance on a fleet of vehicles. This will involve checking and replacing fluids, performing minor repairs, and keeping records of all maintenance performed.",
        "Maintain and repair production equipment in a manufacturing facility. This will involve troubleshooting problems, performing preventive maintenance, and replacing worn or broken parts as needed.",
        "Maintain and repair electrical systems in a residential or commercial setting. This will involve troubleshooting problems, replacing faulty components, and ensuring that the electrical system is up to code."
    };

            var generatedJobs = new List<Job>(); // Create a list to hold the generated jobs

            for (int i = 0; i < jobCount; i++)
            {
                var client = clients.ElementAt(random.Next(clients.Count()));
                string description = descriptionList.ElementAt(random.Next(descriptionList.Count));
                var jobtype = jobTypes.ElementAt(random.Next(jobTypes.Count()));
                var engineer = engineers.ElementAt(random.Next(engineers.Count()));
                JobPriorityEnum selectedPriority = priorityList.ElementAt(random.Next(priorityList.Count));
                JobStatusEnum selectedStatus = isSampleJobs? JobStatusEnum.ASSIGNED : statusList.ElementAt(random.Next(statusList.Count));
                DateTime scheduleTime = GenerateRandomTimesDuringDay();

                // Check if selected status is Resolved or Closed
                if (selectedStatus == JobStatusEnum.RESOLVED || selectedStatus == JobStatusEnum.CLOSED)
                {
                    // Generate a new estimated time until it is earlier than DateTime.Now
                    while (scheduleTime > DateTime.Now)
                    {
                        scheduleTime = GenerateRandomTimesDuringDay();
                    }
                }

                if (selectedStatus == JobStatusEnum.ASSIGNED)
                {
                    // Generate a new estimated time until it is earlier than DateTime.Now
                    while (scheduleTime.Date.Day != DateTime.Now.Day)
                    {
                        scheduleTime = GenerateRandomTimesDuringDay();
                    }
                }

                var estimatedMinutes = random.Next(120);
                // Give Engineer ID if status not open
                int? engineerId;
                if (selectedStatus == JobStatusEnum.OPEN)
                    engineerId = null;
                else
                    engineerId = engineer.Id;

                //TODO: refactoring 
                var generatedJob = await generateSingleJob(user,
                                                            client,
                                                            jobtype,
                                                            engineerId,
                                                            description,
                                                            selectedPriority,
                                                            scheduleTime,
                                                            estimatedMinutes,
                                                            _userService.GetByIdAsync(engineer.Id).Result.Email == user.Email ? JobStatusEnum.ASSIGNED : selectedStatus);

                generatedJobs.Add(generatedJob);
            }

            return generatedJobs;
        }

        private async Task<Job> generateSingleJob(User user, Client client, JobType jobType, int? engineerId, string description, JobPriorityEnum priority,
                                                     DateTime? scheduleTime, int estimatedMinutes, JobStatusEnum status)
        {
            try
            {
                if (status == JobStatusEnum.ASSIGNED && engineerId == null)
                {
                    status = JobStatusEnum.OPEN; // Set status to OPEN
                }
                var jobCountForCompany = await _unitOfWork.JobRepository.Where(j => j.CompanyId == user.CompanyId);
                var nextExternalId = jobCountForCompany.Count() + 1;
                Job job = new Job
                {
                    ExternalId = nextExternalId,
                    ClientId = client.Id,
                    ContactId = client.Contacts?.FirstOrDefault()?.Id,
                    JobTypeId = jobType.Id,
                    JobSubTypeId = jobType.JobSubTypes?.FirstOrDefault()?.Id,
                    LeadEngineerId = engineerId,
                    Description = description,
                    JobPriorityId = (int?)priority,
                    ScheduleDateEnd = scheduleTime,
                    JobDate = DateTime.Now,
                    ModifiedDate = DateTime.Now,
                    EstimatedDuration = estimatedMinutes,
                    JobStatusId = (int?)status,
                    CreatedAt = DateTime.Now,
                    CompanyId = user.CompanyId,
                    CreatedByUserId = user.Id,
                    IsActive = true,
                    IsDeleted = false
                };

                var createdJob = await _jobService.AddAsync(_mapper.Map<JobDto>(job));

                JobIssue jobIssue = new JobIssue
                {
                    Id = 0,
                    JobId = createdJob.Id,
                    JobSessionId = createdJob.JobSessions?.FirstOrDefault()?.Id,
                    AssignedEngId = createdJob.LeadEngineerId,
                    Description = job.Description,
                    JobIssuePriority = "High",
                    CreatedAt = DateTime.Now,
                    CreatedByUserId = user.Id,
                    IsActive = true,
                    IsDeleted = false
                };
                await _unitOfWork.IssueRepository.AddAsync(jobIssue);
                await _unitOfWork.CommitAsync();


                // after
                if (createdJob.JobSubTypeId.HasValue)
                {
                    var maintenanceSheetsBySubTypeId = await _msjobSubTypeService.GetMSsByJobSubtypeId(createdJob.JobSubTypeId.Value);
                    foreach (var ms in maintenanceSheetsBySubTypeId)
                    {
                        if (!await _jobMSService.IsAlreadyCreated(ms.Id, createdJob.Id))
                        {
                            var msJob = new JobMS
                            {
                                CompanyId = createdJob.CompanyId,
                                JobId = createdJob.Id,
                                MaintenanceSheetId = ms.Id,
                                CreatedAt = DateTimeOffset.Now,
                                CreatedByUserId = createdJob.CreatedByUserId,
                                IsActive = true,
                                IsDeleted = false,
                                Source = "Subtype"
                            };

                            await _jobMSService.AddAsync(_mapper.Map<JobMSDto>(msJob));
                        }
                    }
                }

                return job;
            }
            catch (Exception ex)
            {
                throw ex;
            }
        }
        private static DateTime GenerateRandomTimesDuringDay()
        {
            var today = DateTime.UtcNow;
            var date = today;

            DateTime randomDateTime = new DateTime(date.Year, date.Month, date.Day, random.Next(8, 14), 0, 0)
                .AddDays(random.Next(-7, 8));

            return randomDateTime;
        }

       

    }


}
