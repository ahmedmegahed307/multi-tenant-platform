import { OptionBase } from "chakra-react-select";
import { IClient } from "../interfaces/IClient";
import { IUser } from "../interfaces/IUser";
export const ApplicationUrl = {
  LOCAL: "https://localhost:44349/api",
};

//this file is for static data that rarely change and doesn't require backend configuration.
export const PMFrequencyList = [
  { name: "Weekly", value: "7" },
  { name: "Monthly", value: "30" },
  { name: "Quarterly", value: "120" },
  { name: "Semi-Annual", value: "180" },
  { name: "Annual", value: "360" },
];
export const EventType = [
  { label: "Annual Leave", value: "AL" },
  { label: "Meeting", value: "Meeting" },
  { label: "Job", value: "Job" },
];

export interface ColorOption extends OptionBase {
  label: string;
  value: string;
}
//#B3CCCE  , #80D5DB ,#E1F296
export const eventTypeOptions = [
  {
    label: "Annual Leave",
    value: "AL",
    colorScheme: "Primary",
  },
  {
    label: "Meeting",
    value: "Meeting",
    colorScheme: "Primary",
  },
  // {
  //   label: "Job",
  //   value: "Job",
  //   colorScheme: "Primary",
  // },
];

export enum FieldTypes {
  HEADER = "HEADER",
  SUBHEADER = "SUBHEADER",
  CHECKBOX = "CHECKBOX",
  TEXTBOX = "TEXTBOX",
  DROPDOWN = "DROPDOWN",
  IMAGE = "IMAGE",
}
export interface userProps {
  user: IUser | undefined;
}
export interface clientProps {
  client: IClient | undefined;
}
export const workdayOptions = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

// reports
interface Option {
  value: string;
  label: string;
}

export const filterOptions: FilterOption[] = [
  { label: "ALL", value: "" },
  { label: "Open", value: "Open" },
  { label: "Assigned", value: "Assigned" },
  { label: "Resolved", value: "Resolved" },
  { label: "Closed", value: "Closed" },
  { label: "Cancelled", value: "Cancelled" },
  // { label: "Pending", value: "Pending" },
];
export const Priority: Option[] = [
  { value: "1", label: "Low " },
  { value: "2", label: "Medium" },
  { value: "3", label: "High" },
  { value: "4", label: "None" },
];
export const DateType: Option[] = [
  { value: "NONE", label: "NONE " },
  { value: "LOGGED", label: "Logged Date " },
  { value: "SCHEDULED", label: "Scheduled Date" },
  { value: "RESOLVED", label: "Resolved Date" },
  { value: "ASSIGNED", label: "Assigned Date" },
  { value: "CLOSED", label: "Closed Date" },
  { value: "CANCELLED", label: "Cancelled Date" },
];
export const InvoiceDateType: Option[] = [
  { value: "issuedDate", label: "Invoice Issued Date" },
  { value: "dueDate", label: "Invoice Due Date" },
  { value: "paidDate", label: "Invoice Paid Date" },
];
export const Status: Option[] = [
  { value: "1", label: "Open" },
  { value: "2", label: "Assigned" },
  { value: "3", label: "Pending" },
  { value: "4", label: "Resolved" },
  { value: "5", label: "Cancelled" },
  { value: "6", label: "Closed" },
];
export const InvoiceStatus: Option[] = [
  { value: "Draft", label: "Draft" },
  { value: "DraftAndOverdue", label: "Draft and OverDue" },
  { value: "Overdue", label: "Overdue" },
  { value: "Paid", label: "Paid" },
  { value: "PartiallyPaid", label: "Partially Paid" },
  { value: "Sent", label: "Sent" },
];

//job
export type JobStatusStatic =
  | "Open"
  | "Assigned"
  | "Pending"
  | "Resolved"
  | "Closed"
  | "Cancelled";
export type FilterOption = {
  label: string;
  value: JobStatusStatic | "";
};
