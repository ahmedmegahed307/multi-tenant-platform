using Microsoft.EntityFrameworkCore;
using MultiTenantPlatform.Infrastructure;
using MultiTenantPlatform.Domain.Repositories;
using MultiTenantPlatform.Domain.Models.Entities;


namespace MultiTenantPlatform.Infrastructure.Repositories
{
    public class ReportRepository : IReportRepository
    {
        private readonly AppDbContext _context;

        public ReportRepository(AppDbContext context)
        {
            _context = context;
        }
        //JobQuery
        public async Task<IEnumerable<Job>> GetJobQueryReportData(
     DateTime? dateFrom,
     DateTime? dateTo,
     int? jobTypeId,
     int? jobSubTypeId,
     int? jobStatusId,
     int? jobPriorityId,
     int? clientId,
     int? companyId)
        {
            var query = _context.Jobs
                .AsNoTracking()
                .AsSplitQuery()
                .Include(j => j.JobPriority)
                .Include(j => j.LeadEngineer)
                .Include(j => j.JobStatus)
                .Include(j => j.JobType)
                .Include(j => j.JobSubType)
                .Include(j => j.Client)
                .Include(j => j.JobIssues)
                .Include(j => j.JobSessions)
                .AsQueryable();

            query = query.Where(j =>
            j.CompanyId == companyId
            && (!dateFrom.HasValue ||
                (j.ScheduleDateEnd ?? j.JobDate) >= dateFrom)
            && (!dateTo.HasValue ||
                (j.ScheduleDateEnd ?? j.JobDate) <= dateTo)
            && (!jobTypeId.HasValue || j.JobTypeId == jobTypeId)
            && (!jobSubTypeId.HasValue || j.JobSubTypeId == jobSubTypeId)
            && (!jobStatusId.HasValue || j.JobStatusId == jobStatusId)
            && (!jobPriorityId.HasValue || j.JobPriorityId == jobPriorityId)
            && (!clientId.HasValue || j.ClientId == clientId));

            return await query.ToListAsync();
        }

        public async Task<IEnumerable<object>> GetTimeSheetReportData(
    int companyId,
    DateTime? dateFrom,
    DateTime? dateTo,
    List<int>? engineersId)
        {
            var from = dateFrom?.Date;
            var to = dateTo?.Date.AddDays(1);

            var query = _context.JobSessions
                .AsNoTracking()
                .Where(js =>
                    js.EngineerAssignedId.HasValue &&
                    js.EngineerAssigned!.CompanyId == companyId &&
                    (js.JobSessionStatusId == 11 ||
                     js.JobSessionStatusId == 9 ||
                     js.JobSessionStatusId == 10));

            if (engineersId != null && engineersId.Any())
            {
                query = query.Where(js =>
                    engineersId.Contains(js.EngineerAssignedId!.Value));
            }

            // Check whether work or travel overlaps the report period
            query = query.Where(js =>
                (
                    js.WorkStart.HasValue &&
                    (!to.HasValue || js.WorkStart < to) &&
                    (!from.HasValue ||
                        (js.WorkEnd ?? js.WorkStart) >= from)
                )
                ||
                (
                    js.TravelStart.HasValue &&
                    (!to.HasValue || js.TravelStart < to) &&
                    (!from.HasValue ||
                        (js.TravelEnd ?? js.TravelStart) >= from)
                ));

            var data = await query.Select(js => new
            {
                js.TravelStart,
                js.TravelEnd,
                js.WorkStart,
                js.WorkEnd,

                JobId = js.Job!.ExternalId,
                JobTypeName = js.Job.JobType.Name,
                JobSubTypeName = js.Job.JobSubType.Name,

                IssuesDescription = js.Job.JobIssues
                    .Select(issue => issue.Description)
                    .FirstOrDefault(),

                EngineerName = js.EngineerAssigned!.FullName

            }).ToListAsync();

            var result = data.Select(js => new
            {
                js.JobId,
                js.JobTypeName,
                js.JobSubTypeName,
                js.TravelStart,
                js.TravelEnd,
                js.WorkStart,
                js.WorkEnd,
                js.IssuesDescription,
                js.EngineerName,

                TotalWorkTime = CalculateDuration(
                    js.WorkStart,
                    js.WorkEnd,
                    from,
                    to),

                TotalTravelTime = CalculateDuration(
                    js.TravelStart,
                    js.TravelEnd,
                    from,
                    to)

            }).ToList();

            return result;
        }

        private static TimeSpan CalculateDuration(
            DateTime? start,
            DateTime? end,
            DateTime? dateFrom,
            DateTime? dateTo)
                {
                    if (!start.HasValue || !end.HasValue)
                        return TimeSpan.Zero;

                    var actualStart = start.Value;
                    var actualEnd = end.Value;

                    if (dateFrom.HasValue && actualStart < dateFrom.Value)
                        actualStart = dateFrom.Value;

                    if (dateTo.HasValue && actualEnd > dateTo.Value)
                        actualEnd = dateTo.Value;

                    if (actualEnd <= actualStart)
                        return TimeSpan.Zero;

                    return actualEnd - actualStart;
                }
            }
}
