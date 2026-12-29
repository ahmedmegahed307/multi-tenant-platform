export interface ExportJob {
  externalId: number;
  client: string;
  customerPO: string;
  type: string;
  subtype: string;
  assignee: string;
  scheduleDate: string;
  totalTravelTime: number;
  totalWorkTime: number;
  status: string;
  priority: string;
  resolution?: string;
  address?: string;
  description?: string;
  jobDate?: string;
}

export interface ITimeSheet {
  engineer: string;
  jobId: number;
  travelStart: string;
  travelEnd: string;
  workStart: string;
  workEnd: string;
  totalWorkTime: number;
  jobType: string;
  jobSubType: string;
  issue: string;
}

export interface ExportJobType {
  name: string;
  associatedSubtypes: string;
}
