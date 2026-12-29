using System.Threading.Tasks;
using MultiTenantPlatform.Shared.DTOs;

namespace MultiTenantPlatform.Application.IServices
{
    public interface IPMVisitService
    {
        Task<PMVisitDto> GetByIdAsync(int id);

        Task<PMVisitDto> UpdateAsync(int id, PMVisitDto dto);
    }
}