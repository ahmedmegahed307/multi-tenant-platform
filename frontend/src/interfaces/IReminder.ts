export interface IReminder {
  id?: string;
  clientName?: string;
  contractRef?: string;
  jobId?: number;
  jobExternalId?: number;
  reminderDate?: string;
  reminderDetails?: string;
  engineerName?: string;
  companyId?: number;
  isActive?: boolean;
  isSeen?: boolean;
}
