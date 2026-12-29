using MultiTenantPlatform.Domain.UnitOfWork;
using MultiTenantPlatform.Domain.Repositories;
using AutoMapper;
using Microsoft.AspNetCore.Http;
using MultiTenantPlatform.Application.IServices;
using MultiTenantPlatform.Domain.Models.Entities;
using MultiTenantPlatform.Application.DTOs;

namespace MultiTenantPlatform.Application.Services
{
    public class CompanyService : Service<Company, CompanyDto>, ICompanyService
    {
        public readonly IUnitOfWork _unitOfWork;
        private readonly IBlobService _blobService;
        private readonly IGenericRepository<Company> _repository;
        public CompanyService(IUnitOfWork unitOfWork, IGenericRepository<Company> repository, IMapper mapper, IBlobService blobService) : base(unitOfWork, repository, mapper)
        {
            _repository = repository;
            _unitOfWork = unitOfWork;
            _blobService = blobService;
        }

        public async Task<bool> IsEmailExist(string email)
        {
            return await _unitOfWork.CompanyRepository.ExistsAsync(x => x.Email == email);
        }
        public async Task<bool> IsNameExist(string name)
        {
            return await _unitOfWork.CompanyRepository.ExistsAsync(x => x.Name == name);
        }

        public async Task UpdateLogo(int companyId, IFormFile logo)
        {
            var fileName = $"{Guid.NewGuid()}_{logo.FileName}";
            var fileUrl = await _blobService.UploadFileAsync(logo.OpenReadStream(), fileName);
            var company = await _unitOfWork.CompanyRepository.GetByIdAsync(companyId);
            company.LogoUrl = fileUrl!.AbsoluteUri;
            await _unitOfWork.CommitAsync();
        }
        
        public async Task DeleteLogo(int companyId)
        {
            var company = await _unitOfWork.CompanyRepository.GetByIdAsync(companyId);
            if (company.LogoUrl != null)
            {
                var fileName = Path.GetFileName(new Uri(company.LogoUrl).LocalPath);
                await _blobService.RemoveFileAsync(fileName);
                company.LogoUrl = null;
                await _unitOfWork.CommitAsync();
            }
        }
    }
}
