using MultiTenantPlatform.Domain.Models;
using MultiTenantPlatform.Domain.Models.Entities;
using MultiTenantPlatform.Domain.UnitOfWork;

namespace MultiTenantPlatform.Application.Services
{
    internal static class JobIssueAssetHelper
    {
        public static async Task SetAssetsAsync(
            IUnitOfWork unitOfWork,
            Job job,
            JobIssue issue,
            IEnumerable<int> assetIds)
        {
            var ids = assetIds.Distinct().ToList();

            if (ids.Any(x => x <= 0))
                throw new ArgumentException("Invalid asset ID.");

            var assets = (await unitOfWork.AssetRepository.Where(
                x => ids.Contains(x.Id)
                    && x.CompanyId == job.CompanyId
                    && x.ClientId == job.ClientId
                    && x.IsActive
                    && !x.IsDeleted
            )).ToList();

            if (assets.Count != ids.Count)
            {
                throw new ArgumentException(
                    "One or more assets are invalid or do not " +
                    "belong to the job client.");
            }

            foreach (var link in issue.JobIssueAssets)
            {
                bool selected = ids.Contains(link.AssetId);

                link.IsActive = selected;
                link.IsDeleted = !selected;
            }

            foreach (var asset in assets)
            {
                if (issue.JobIssueAssets.Any(
                    x => x.AssetId == asset.Id))
                {
                    continue;
                }

                issue.JobIssueAssets.Add(new JobIssueAsset
                {
                    CompanyId = job.CompanyId,
                    JobIssue = issue,
                    AssetId = asset.Id,
                    Asset = asset,
                    CreatedByUserId = issue.CreatedByUserId,
                    CreatedAt = DateTimeOffset.UtcNow
                });
            }

            // Temporary legacy compatibility.
            issue.AssetId = ids.Count == 1
                ? ids[0]
                : null;
        }
    }
}