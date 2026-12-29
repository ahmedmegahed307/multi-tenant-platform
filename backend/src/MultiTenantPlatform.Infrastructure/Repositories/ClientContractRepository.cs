using Microsoft.EntityFrameworkCore;
using MultiTenantPlatform.Infrastructure;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using MultiTenantPlatform.Domain.Repositories;
using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Infrastructure.Repositories
{
    public class ClientContractRepository
        : Repository<ClientContract>, IClientContractRepository
    {
        public ClientContractRepository(AppDbContext context)
            : base(context)
        {
        }

        public async Task<List<ClientContract>> GetContractsAsync(
            int companyId,
            int? clientId = null,
            bool? isActive = null)
        {
            var query = _context.Set<ClientContract>()
                .IgnoreQueryFilters()
                .AsNoTracking()
                .Include(x => x.Client)
                .Where(x =>
                    x.CompanyId == companyId &&
                    x.Client.CompanyId == companyId &&
                    !x.IsDeleted);

            if (clientId.HasValue)
            {
                query = query.Where(x =>
                    x.ClientId == clientId.Value);
            }

            if (isActive.HasValue)
            {
                query = query.Where(x =>
                    x.IsActive == isActive.Value);
            }

            return await query
                .OrderBy(x => x.ContractRef)
                .ToListAsync();
        }

        public async Task<ClientContract?> GetContractAsync(
            int id,
            int companyId)
        {
            return await _context.Set<ClientContract>()
                .IgnoreQueryFilters()
                .AsTracking()
                .Include(x => x.Client)
                .FirstOrDefaultAsync(x =>
                    x.Id == id &&
                    x.CompanyId == companyId &&
                    x.Client.CompanyId == companyId &&
                    !x.IsDeleted);
        }

        public async Task<bool> ContractRefExistsAsync(
            int companyId,
            string contractRef,
            int? excludeContractId = null)
        {
            var query = _context.Set<ClientContract>()
                .IgnoreQueryFilters()
                .Where(x =>
                    x.CompanyId == companyId &&
                    x.ContractRef == contractRef);

            if (excludeContractId.HasValue)
            {
                query = query.Where(x =>
                    x.Id != excludeContractId.Value);
            }

            return await query.AnyAsync();
        }

        public async Task<bool> HasPMLinesAsync(
            int clientContractId,
            int companyId)
        {
            return await _context.Set<PMLine>()
                .IgnoreQueryFilters()
                .AnyAsync(x =>
                    x.ClientContractId == clientContractId &&
                    x.CompanyId == companyId);
        }
    }
}