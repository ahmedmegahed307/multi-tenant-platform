export const PM_FREQUENCIES = [
  { value: 1, label: "Annually" },
  { value: 2, label: "Every 6 months" },
  { value: 3, label: "Every 4 months" },
  { value: 4, label: "Quarterly" },
  { value: 6, label: "Every 2 months" },
  { value: 12, label: "Monthly" },
];

export const PM_MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export const formatPMDate = (
  value?: string | null,
  emptyValue = "-",
): string => {
  if (!value) return emptyValue;

  const [year, month, day] = value.substring(0, 10).split("-");

  return `${day}/${month}/${year}`;
};

export const formatPMDateTime = (value?: string | null): string => {
  if (!value) return "-";

  const date = new Date(value);

  return Number.isNaN(date.getTime()) ? "-" : date.toLocaleString("en-GB");
};

export const getPMFrequencyLabel = (visitsPerYear: number): string => {
  return (
    PM_FREQUENCIES.find((frequency) => frequency.value === visitsPerYear)
      ?.label ?? "-"
  );
};

export const getLocalDateString = (): string => {
  const date = new Date();

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

export const formatPMAmount = (value?: number | null): string => {
  if (value == null) return "-";

  return value.toLocaleString("en-GB", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
};
