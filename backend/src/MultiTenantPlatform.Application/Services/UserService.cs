using AutoMapper;
using Microsoft.AspNetCore.Http;
using MultiTenantPlatform.Application.IServices;
using System.Net;
using MultiTenantPlatform.Domain.Repositories;
using MultiTenantPlatform.Domain.UnitOfWork;
using MultiTenantPlatform.Domain.Models.Entities;
using MultiTenantPlatform.Domain.Enums;
using MultiTenantPlatform.Application.DTOs;
using MultiTenantPlatform.Application.Security;

namespace MultiTenantPlatform.Application.Services
{
    public class UserService : Service<User, UserDto>, IUserService
    {
        private readonly IGenericRepository<User> _repository;
        private readonly IEmailService _emailService;
        private readonly IBlobService _blobService;

        private readonly IUnitOfWork _unitOfWork;
        private readonly IMapper _mapper;


        public UserService(IUnitOfWork unitOfWork, IGenericRepository<User> repository, IEmailService emailService, IMapper mapper, IBlobService blobService) : base(unitOfWork, repository, mapper)
        {
            _unitOfWork = unitOfWork;
            _repository = repository;
            _emailService = emailService;
            _mapper = mapper;
            _blobService = blobService;
        }
        public async Task<IEnumerable<UserDto>> GetAllUsers(bool isActive, int companyId)
        {
            var users = _unitOfWork.UserRepository.GetAllUsers(isActive, companyId).Result;
            return _mapper.Map<IEnumerable<UserDto>>(users);

        }
        public async Task<IEnumerable<UserDto>> GetAllEngineers(bool isActive, int companyId)
        {
           var engineers = await _unitOfWork.UserRepository.GetEngineers(isActive, companyId);
           return _mapper.Map<IEnumerable<UserDto>>(engineers);
        }

        public UserDto GetByEmail(string email, int companyId)
        {
            var dto =Where(a=>a.Email ==email&& a.CompanyId==companyId).Result.Select( 
                x => new UserDto
                {
                    Id = x.Id,
                    FirstName = x.FirstName,
                    LastName = x.LastName,
                    Email = x.Email,
                    Phone = x.Phone,
                    UserRoleId = x.UserRoleId,
                    CompanyId = x.Company?.Id,
                }
                ).FirstOrDefault();

            return dto;
        }
        public UserDto GetById(int id)
        {
            var user =  GetByIdAsync(id);
            return _mapper.Map<UserDto>(user);
        }

        public async Task<bool> IsExist(string email)
        {
            return await _unitOfWork.UserRepository.ExistsAsync(x => x.Email == email);
        }

        public async Task<UserDto> GetEngineerByName(string name, int companyId)
        {
            var engineer =   _unitOfWork.UserRepository.GetEngineerByName(name, companyId).Result;
            return _mapper.Map<UserDto>(engineer);
        }
        public async Task UpdatePhoto(int userId, IFormFile photo)
        {
            var fileName = $"{Guid.NewGuid()}_{photo.FileName}";
            var fileUrl = await _blobService.UploadFileAsync(photo.OpenReadStream(), fileName);

            var user = await _unitOfWork.UserRepository.GetByIdAsync(userId);
            user.ProfilePhotoUrl = fileUrl!.AbsoluteUri;
            await _unitOfWork.CommitAsync();
        }
        
        public async Task DeletePhoto(int userId)
        {
            var user = await _unitOfWork.UserRepository.GetByIdAsync(userId);
            if (user.ProfilePhotoUrl != null)
            {
                var fileName = Path.GetFileName(new Uri(user.ProfilePhotoUrl).LocalPath);
                await _blobService.RemoveFileAsync(fileName);
                user.ProfilePhotoUrl = null;
                await _unitOfWork.CommitAsync();
            }
        }
        public async Task RegisterClientUserAsync(Client client)
        {
            var generatedPassword = GenerateTemporaryPassword();

            var newUser = new User
            {
                CompanyId = client.CompanyId,
                Email = client.PrimaryContactEmail!,
                FirstName = client.Name,
                LastName = client.Name,
                Phone = client.PrimaryContactPhone,
                UserRoleId = (int)UserRoleEnum.Client,
                IsActive = true,
                ClientId = client.Id,
                GeneratedPassword = generatedPassword,
                PasswordHash = BCrypt.Net.BCrypt.HashPassword(generatedPassword),
            };

            var user =  await _unitOfWork.UserRepository.AddAsync(newUser);
            await _unitOfWork.CommitAsync();
        }

        private string GenerateTemporaryPassword()
        {
            var manager = new PasswordHelper();
            return manager.GeneratedPasswordKey();
        }
      

    }

}
