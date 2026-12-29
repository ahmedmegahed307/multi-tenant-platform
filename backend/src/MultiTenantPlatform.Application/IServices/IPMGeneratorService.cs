using System.Collections.Generic;
using System.Threading.Tasks;
using MultiTenantPlatform.Application.DTOs;

namespace MultiTenantPlatform.Application.IServices
{
    public interface IPMGeneratorService
    {
        Task<List<PMGenerationRunItemDto>> PreviewAsync(
            int year,
            int month);

        Task<PMGenerationRunDto> GenerateAsync(
            int year,
            int month);

        Task<PMGenerationRunDto> GenerateVisitAsync(
            int pmVisitId);

        Task<List<PMGenerationRunDto>> GetHistoryAsync(
            int? year = null,
            int? month = null);

        Task<PMGenerationRunDto> GetHistoryByIdAsync(int id);
    }
}