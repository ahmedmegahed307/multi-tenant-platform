import { api } from "./api-fetch";

// Support tickets are stored in the UKFS back office; this API only forwards them.

export interface ISupportMessage {
  id: number;
  authorType: "customer" | "staff" | "system";
  authorName?: string;
  body: string;
  channel: string;
  createdAt: string;
}

export interface ISupportTicket {
  id: number;
  requesterName: string;
  requesterEmail: string;
  subject: string;
  category: string;
  priority: string;
  status: "New" | "Open" | "WaitingOnCustomer" | "Resolved" | "Closed";
  createdAt: string;
  updatedAt: string;
  messages?: ISupportMessage[];
}

export interface ICreateSupportTicket {
  subject: string;
  body: string;
  category: string;
  priority: string;
}

const setToken = () => {
  const token = localStorage.getItem("token");
  if (token) api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
};

export const getSupportTickets = async (): Promise<ISupportTicket[]> => {
  setToken();
  const response = await api.get("/Support/Tickets");
  return response.data.data ?? [];
};

export const getSupportTicket = async (id: number): Promise<ISupportTicket> => {
  setToken();
  const response = await api.get(`/Support/Tickets/${id}`);
  return response.data.data;
};

export const createSupportTicket = async (ticket: ICreateSupportTicket): Promise<ISupportTicket> => {
  setToken();
  const response = await api.post("/Support/Tickets", ticket);
  return response.data.data;
};

export const addSupportMessage = async (id: number, body: string): Promise<ISupportTicket> => {
  setToken();
  const response = await api.post(`/Support/Tickets/${id}/Messages`, { body });
  return response.data.data;
};

/** Error text from the UKFS API envelope ({ message }) or a fallback. */
export const supportErrorMessage = (error: any, fallback: string) => {
  const message = error?.response?.data?.message;
  return typeof message === "string" && message.length > 0 ? message : fallback;
};

export const SUPPORT_STATUS: Record<ISupportTicket["status"], { label: string; color: string }> = {
  New: { label: "Received", color: "blue" },
  Open: { label: "With support", color: "blue" },
  WaitingOnCustomer: { label: "Awaiting your reply", color: "orange" },
  Resolved: { label: "Resolved", color: "green" },
  Closed: { label: "Closed", color: "gray" },
};

export const SUPPORT_CATEGORIES = [
  { value: "question", label: "Question" },
  { value: "problem", label: "Something isn't working" },
  { value: "feature", label: "Feature request" },
  { value: "billing", label: "Billing / subscription" },
  { value: "other", label: "Other" },
];

export const SUPPORT_PRIORITIES = [
  { value: "low", label: "Low" },
  { value: "normal", label: "Normal" },
  { value: "high", label: "High" },
  { value: "urgent", label: "Urgent - work is blocked" },
];
