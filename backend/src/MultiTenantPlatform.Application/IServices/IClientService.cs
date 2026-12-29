using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using MultiTenantPlatform.Shared.DTOs;
using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Application.IServices
{
    public interface IClientService : IService<Client, ClientDto>
    {
        Task<ClientDto> AddClientAsync(ClientDto dto);
        Task<Client> GetByName(string name, int companyId);
        Task<ClientImportResultDto> ImportClientsAsync(Stream stream);
    }
}
