
export const formatDateToIrishDate = (
  isoDateStr: string | undefined,
  timeZone: "UTC" | "Europe/Dublin" = "Europe/Dublin",
): string => {
  if (!isoDateStr) return "-";

  let normalizedDate = isoDateStr.trim();

  // Reduce fractional seconds to JavaScript's supported milliseconds.
  normalizedDate = normalizedDate.replace(
    /\.(\d{3})\d*(?=Z|[+-]\d{2}:\d{2}$)/,
    ".$1",
  );

  // Assume UTC only if no timezone information is provided.
  const hasTimeZone = /Z$|[+-]\d{2}:\d{2}$/.test(normalizedDate);

  if (!hasTimeZone) {
    normalizedDate += "Z";
  }

  const date = new Date(normalizedDate);

  if (Number.isNaN(date.getTime())) {
    console.error("Invalid date received:", isoDateStr);
    return "-";
  }

  return new Intl.DateTimeFormat("en-GB", {
    timeZone,
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  })
    .format(date)
    .replace(",", "");
};
