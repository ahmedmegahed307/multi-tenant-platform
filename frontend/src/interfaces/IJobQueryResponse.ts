export interface JobQueryResponse {
  jobId: number;
  jobExternalId?: number;
  jobDate: Date;
  scheduleDateEnd: Date;
  assignedDate: Date;
  estimatedDuration: number;
  description: string;
  clientId: number;
  clientName: string;
  addressLine1: string;
  addressLine2: string;
  city: string;
  jobTypeId: number;
  jobTypeName: string;
  jobSubTypeId: number;
  jobSubTypeName: string;
  leadengineerId: number;
  engineerName: string;
  priorityId: number;
  priorityName: string;
  statusId: number;
  statusName: string;
  totalTravelTime: number;
  totalWorkTime: number;
  customerPO?: string;
  resolution?: string;
  site: JobQuerySiteResponse;
}
interface JobQuerySiteResponse {
  name: string;
  addressLine1: string;
  addressLine2: string;
}
