using Azure.Storage.Blobs;
using Azure.Storage.Blobs.Models;
using Microsoft.AspNetCore.Http;
using MultiTenantPlatform.Application.IServices;

namespace MultiTenantPlatform.Application.Services
{
    public class BlobService : IBlobService
    {

        private readonly string _containerName;
        private readonly BlobServiceClient _blobServiceClient;

        public BlobService(string connectionString, string containerName)
        {
            _containerName = containerName;
            _blobServiceClient = new BlobServiceClient(connectionString);
        }

        public async Task<string> UploadFileAsync(IFormFile file)
        {
            if (file == null || file.Length == 0)
            {
                throw new ArgumentException("Invalid file");
            }

            BlobContainerClient containerClient = _blobServiceClient.GetBlobContainerClient(_containerName);
            string blobName = Guid.NewGuid().ToString() + Path.GetExtension(file.FileName);

            BlobClient blobClient = containerClient.GetBlobClient(blobName);

            using (Stream stream = file.OpenReadStream())
            {
                await blobClient.UploadAsync(stream, true);
                var uri = blobClient.Uri;
            }

            return blobName;
        }
        public async Task<Uri?> UploadFileAsync(Stream stream, string name)
        {

            if (stream == null || stream.Length == 0)
            {
                throw new ArgumentException("Invalid file");
            }

            BlobContainerClient containerClient = _blobServiceClient.GetBlobContainerClient(_containerName);
            string blobName = Guid.NewGuid().ToString() + name;

            BlobClient blobClient = containerClient.GetBlobClient(blobName);

            await blobClient.UploadAsync(stream, true);
            var uri = blobClient.Uri;

            return uri;
        }


        public async Task<bool> RemoveFileAsync(string blobName)
        {
            BlobContainerClient containerClient = _blobServiceClient.GetBlobContainerClient(_containerName);
            BlobClient blobClient = containerClient.GetBlobClient(blobName);

            bool isDeleted = await blobClient.DeleteIfExistsAsync();

            return isDeleted;
        }

        public async Task<Stream> GetFileAsync(string blobName)
        {
            BlobContainerClient containerClient = _blobServiceClient.GetBlobContainerClient(_containerName);
            BlobClient blobClient = containerClient.GetBlobClient(blobName);

            BlobDownloadInfo download = await blobClient.DownloadAsync();

            return download.Content;
        }
    }
}
