using MultiTenantPlatform.Domain.UnitOfWork;
using MultiTenantPlatform.Domain.Repositories;
using AutoMapper;
using Microsoft.AspNetCore.Http;
using MultiTenantPlatform.Application.IServices;
using MultiTenantPlatform.Domain.Models.Entities;
using MultiTenantPlatform.Application.DTOs;

namespace MultiTenantPlatform.Application.Services
{
    public class TenantService : Service<Tenant, TenantDto>, ITenantService
    {
        public readonly IUnitOfWork _unitOfWork;
        private readonly IBlobService _blobService;
        private readonly IGenericRepository<Tenant> _repository;
        public TenantService(IUnitOfWork unitOfWork, IGenericRepository<Tenant> repository, IMapper mapper, IBlobService blobService) : base(unitOfWork, repository, mapper)
        {
            _repository = repository;
            _unitOfWork = unitOfWork;
            _blobService = blobService;
        }

        public async Task<bool> IsEmailExist(string email)
        {
            return await _unitOfWork.TenantRepository.ExistsAsync(x => x.Email == email);
        }
        public async Task<bool> IsNameExist(string name)
        {
            return await _unitOfWork.TenantRepository.ExistsAsync(x => x.Name == name);
        }

        public async Task UpdateLogo(int tenantId, IFormFile logo)
        {
            var fileName = $"{Guid.NewGuid()}_{logo.FileName}";
            var fileUrl = await _blobService.UploadFileAsync(logo.OpenReadStream(), fileName);
            var tenant = await _unitOfWork.TenantRepository.GetByIdAsync(tenantId);
            tenant.LogoUrl = fileUrl!.AbsoluteUri;
            await _unitOfWork.CommitAsync();
        }
        
        public async Task DeleteLogo(int tenantId)
        {
            var tenant = await _unitOfWork.TenantRepository.GetByIdAsync(tenantId);
            if (tenant.LogoUrl != null)
            {
                var fileName = Path.GetFileName(new Uri(tenant.LogoUrl).LocalPath);
                await _blobService.RemoveFileAsync(fileName);
                tenant.LogoUrl = null;
                await _unitOfWork.CommitAsync();
            }
        }
    }
}
