using MultiTenantPlatform.Domain.UnitOfWork;
using MultiTenantPlatform.Domain.Repositories;
using AutoMapper;
using System;
using ClosedXML.Excel;
using MultiTenantPlatform.Application.IServices;
using MultiTenantPlatform.Domain.Models.Entities;
using MultiTenantPlatform.Application.DTOs;

namespace MultiTenantPlatform.Application.Services
{
    public class ClientService : Service<Client, ClientDto>, IClientService
    {
        private readonly IUnitOfWork _unitOfWork;
        private readonly ICurrentUserService _currentUserService;
        private readonly IMapper _mapper;
        private readonly IUserService _userService;

        public ClientService(IUnitOfWork unitOfWork,
                            IGenericRepository<Client> repository,
                            IMapper mapper,
                            ICurrentUserService currentUserService,
                            IUserService userService) :
                            base(unitOfWork, repository, mapper)
        {
            _unitOfWork = unitOfWork;
            _mapper = mapper;
            _userService = userService;
            _currentUserService = currentUserService;
        }

        public async Task<ClientDto> AddClientAsync(ClientDto dto)
        {
            var client = _mapper.Map<Client>(dto);
            var createdClient = await _unitOfWork.ClientRepository.AddAsync(client);
            await _unitOfWork.CommitAsync();
            return _mapper.Map<ClientDto>(createdClient);

        }



        public async Task<Client> GetByName(string name, int companyId)
        {
            if (string.IsNullOrEmpty(name))
            {
                throw new ArgumentException("Client name cannot be null or empty.", nameof(name));
            }

            if (companyId <= 0)
            {
                throw new ArgumentOutOfRangeException(nameof(companyId), "CompanyId must be greater than 0.");
            }

            return await _unitOfWork.ClientRepository.GetByName(name, companyId);
        }

        public async Task<ClientImportResultDto> ImportClientsAsync(Stream stream)
        {
            var result = new ClientImportResultDto();
            var currentUserCompanyId = _currentUserService.GetCurrentUser().CompanyId;

            using var workbook = new XLWorkbook(stream);

            var worksheet = workbook.Worksheet(1);

            var rows = worksheet.RowsUsed()
                .Skip(1); // Skip header

            foreach (var row in rows)
            {
                result.TotalRows++;

                try
                {
                    var importDto = new ClientImportDto
                    {
                        CompanyId = currentUserCompanyId.Value,
                        Code = row.Cell(1).GetString().Trim(),
                        Name = row.Cell(2).GetString().Trim(),
                        AddressLine1 = row.Cell(3).GetString().Trim(),
                        AddressLine2 = row.Cell(4).GetString().Trim(),
                        City = row.Cell(5).GetString().Trim(),
                        PostCode = row.Cell(6).GetString().Trim(),
                        PrimaryContactPhone = row.Cell(7).GetString().Trim(),
                        Fax = row.Cell(8).GetString().Trim(),
                        PrimaryContactEmail = row.Cell(9).GetString().Trim(),
                        PrimaryContactName = row.Cell(10).GetString().Trim(),
                        CreatedAt = GetDateTimeOffset(row.Cell(11))
                    };


                    var client = _mapper.Map<Client>(importDto);

                    await _unitOfWork.ClientRepository.AddAsync(client);

                    result.SuccessCount++;
                }
                catch (Exception ex)
                {
                    result.FailedCount++;

                    result.Errors.Add(new ClientImportErrorDto
                    {
                        RowNumber = row.RowNumber(),
                        ClientName = row.Cell(2).GetString(),
                        Error = ex.Message
                    });
                }
            }

            await _unitOfWork.CommitAsync();

            return result;
        }
        private DateTimeOffset GetDateTimeOffset(IXLCell cell)
        {
            var value = cell.GetString().Trim();

            if (DateTimeOffset.TryParse(value, out var date))
                return date.ToUniversalTime();

            return DateTimeOffset.UtcNow;
        }


    }


}
