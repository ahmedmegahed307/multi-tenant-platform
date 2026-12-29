using Microsoft.AspNetCore.Http;

namespace MultiTenantPlatform.Application.IServices
{
    public interface IBlobService
    {
        Task<string> UploadFileAsync(IFormFile file);
        Task<Uri?> UploadFileAsync(Stream stream, string name);
        Task<bool> RemoveFileAsync(string blobName);
        Task<Stream> GetFileAsync(string blobName);
    }
}
