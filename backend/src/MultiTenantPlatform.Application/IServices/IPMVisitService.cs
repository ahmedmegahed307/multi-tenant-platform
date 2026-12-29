using System.Threading.Tasks;
using MultiTenantPlatform.Application.DTOs;

namespace MultiTenantPlatform.Application.IServices
{
    public interface IPMVisitService
    {
        Task<PMVisitDto> GetByIdAsync(int id);

        Task<PMVisitDto> UpdateAsync(int id, PMVisitDto dto);
    }
}