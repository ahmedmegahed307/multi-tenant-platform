using System;
using System.Collections.Generic;
using System.Linq;
using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Application.Services
{
    public static class PMVisitPlanner
    {
        private static readonly int[] AllowedFrequencies =
        {
            1, 2, 3, 4, 6, 12
        };

        public static bool IsValidFrequency(int visitsPerYear)
        {
            return AllowedFrequencies.Contains(visitsPerYear);
        }

        public static DateOnly GetToday()
        {
            var localTime = TimeZoneInfo.ConvertTimeBySystemTimeZoneId(
                DateTimeOffset.UtcNow,
                "Europe/London");

            return DateOnly.FromDateTime(localTime.DateTime);
        }

        public static bool IsGenerated(PMVisit visit)
        {
            return visit.GeneratedAt.HasValue ||
                   visit.Job != null;
        }

        public static bool IsWithinContract(
            DateOnly date,
            ClientContract contract)
        {
            return date >= contract.StartDate &&
                   (!contract.ExpiryDate.HasValue ||
                    date <= contract.ExpiryDate.Value);
        }

        public static DateOnly GetPlanningEndDate(
            PMLine line,
            ClientContract contract)
        {
            var start = GetToday();

            if (line.FirstServiceDate > start)
            {
                start = line.FirstServiceDate;
            }

            if (contract.StartDate > start)
            {
                start = contract.StartDate;
            }

            return start.Year >= 9999
                ? DateOnly.MaxValue
                : start.AddMonths(12).AddDays(-1);
        }

        public static List<DateOnly> CalculateOccurrences(
            DateOnly firstServiceDate,
            int visitsPerYear,
            DateOnly dateFrom,
            DateOnly dateTo)
        {
            if (!IsValidFrequency(visitsPerYear))
            {
                throw new ArgumentException(
                    "Invalid maintenance frequency.");
            }

            var dates = new List<DateOnly>();

            if (dateTo < dateFrom ||
                dateTo < firstServiceDate)
            {
                return dates;
            }

            int interval = 12 / visitsPerYear;

            int maximumMonths =
                (dateTo.Year - firstServiceDate.Year) * 12 +
                dateTo.Month - firstServiceDate.Month;

            for (int months = 0;
                 months <= maximumMonths;
                 months += interval)
            {
                // Always calculate from the original anchor.
                var occurrenceDate =
                    firstServiceDate.AddMonths(months);

                if (occurrenceDate >= dateFrom &&
                    occurrenceDate <= dateTo)
                {
                    dates.Add(occurrenceDate);
                }
            }

            return dates;
        }

        public static void ReconcileVisits(
            PMLine line,
            ClientContract contract,
            List<PMVisit> existingVisits,
            DateOnly planningEndDate,
            int? userId,
            bool updateDuration = false)
        {
            var today = GetToday();

            var recurrenceStart =
                line.RecurrenceEffectiveDate ??
                line.FirstServiceDate;

            // The planning date must include visits that
            // were already materialized previously.
            var lastExistingDate = existingVisits
                .Select(x => (DateOnly?)x.OccurrenceDate)
                .Max();

            if (lastExistingDate.HasValue &&
                lastExistingDate.Value > planningEndDate)
            {
                planningEndDate = lastExistingDate.Value;
            }

            var dateFrom = line.FirstServiceDate;

            if (recurrenceStart > dateFrom)
            {
                dateFrom = recurrenceStart;
            }

            if (contract.StartDate > dateFrom)
            {
                dateFrom = contract.StartDate;
            }

            var dateTo = planningEndDate;

            if (contract.ExpiryDate.HasValue &&
                contract.ExpiryDate.Value < dateTo)
            {
                dateTo = contract.ExpiryDate.Value;
            }

            var requiredDates = CalculateOccurrences(
                line.FirstServiceDate,
                line.VisitsPerYear,
                dateFrom,
                dateTo)
                .ToHashSet();

            var existingByDate = existingVisits
                .ToDictionary(x => x.OccurrenceDate);

            int nextExternalId = existingVisits
                .Select(x => x.ExternalId)
                .DefaultIfEmpty(0)
                .Max() + 1;

            // Update existing visits.
            foreach (var visit in existingVisits)
            {
                // Generated visits must remain unchanged.
                if (IsGenerated(visit))
                {
                    continue;
                }

                // Historical occurrences belonging to an earlier
                // recurrence must not be rebuilt.
                if (visit.OccurrenceDate < recurrenceStart)
                {
                    if (!visit.IsDeleted)
                    {
                        visit.IsActive = IsWithinContract(
                            visit.PlannedDate,
                            contract);
                    }

                    if (!visit.IsDeleted &&
                        updateDuration &&
                        visit.PlannedDate >= today)
                    {
                        visit.EstimatedDuration =
                            line.EstimatedDuration;
                    }

                    continue;
                }

                if (!MatchesRecurrence(line, visit.OccurrenceDate))
                {
                    // No longer required by the current schedule.
                    visit.IsActive = false;
                    visit.IsDeleted = true;

                    continue;
                }

                if (visit.IsDeleted)
                {
                    // Restore only if this occurrence is required
                    // again by the current schedule.
                    if (!requiredDates.Contains(
                            visit.OccurrenceDate))
                    {
                        continue;
                    }

                    visit.IsDeleted = false;

                    visit.PlannedDate = visit.OccurrenceDate;

                    visit.EstimatedDuration =
                        line.EstimatedDuration;
                }

                // Suppress visits outside the contract dates.
                // Keep the record so it can be restored later.
                visit.IsActive = IsWithinContract(
                    visit.PlannedDate,
                    contract);

                if (updateDuration &&
                    visit.PlannedDate >= today)
                {
                    visit.EstimatedDuration =
                        line.EstimatedDuration;
                }
            }

            // Create missing occurrences.
            foreach (var occurrenceDate in requiredDates.OrderBy(x => x))
            {
                if (existingByDate.ContainsKey(occurrenceDate))
                {
                    continue;
                }

                var visit = new PMVisit
                {
                    CompanyId = line.CompanyId,
                    PMLineId = line.Id,
                    PMLine = line,

                    ExternalId = nextExternalId++,

                    OccurrenceDate = occurrenceDate,
                    PlannedDate = occurrenceDate,

                    EstimatedDuration = line.EstimatedDuration,

                    GeneratedAt = null,
                    GeneratedByUserId = null,

                    IsActive = true,
                    IsDeleted = false,

                    CreatedAt = DateTimeOffset.UtcNow,
                    CreatedByUserId = userId
                };

                line.PMVisits.Add(visit);

                existingVisits.Add(visit);

                existingByDate.Add(occurrenceDate, visit);
            }
        }

        private static bool MatchesRecurrence(
            PMLine line,
            DateOnly occurrenceDate)
        {
            if (occurrenceDate < line.FirstServiceDate)
            {
                return false;
            }

            int interval = 12 / line.VisitsPerYear;

            int months =
                (occurrenceDate.Year -
                    line.FirstServiceDate.Year) * 12 +
                occurrenceDate.Month -
                    line.FirstServiceDate.Month;

            return months % interval == 0 &&
                   line.FirstServiceDate.AddMonths(months)
                       == occurrenceDate;
        }
    }
}