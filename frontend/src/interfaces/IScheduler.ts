export interface Scheduler {
  event?: ISchedulerEvent;
  job?: ISchedulerJob;
}
export interface ISchedulerEvent {
  id?: number;
  companyId: number;
  eventType?: string;
  title?: string;
  startDate?: Date;
  endDate?: Date;
  description?: string;
  employeesId?: string;
  createdByUserId?: number;
  modifiedByUserId?: number;
  modifiedDate?: string;
  employees?: IEmployee[];
}
export interface IEmployee {
  id?: number;
  name?: string;
}

export interface ISchedulerJob {
  id: number;
  externalId?: number;
  eventType?: string;
  title?: string;
  startDate?: Date;
  endDate?: Date;
  description?: string;
  clientId?: number;
  clientName?: string;
  siteId?: number;
  siteName?: string;
  contactId?: number;
  contactName?: string;
  jobTypeId: number;
  jobTypeName?: string;
  jobSubTypeId?: number;
  jobSubTypeName?: string;
  leadEngineerId?: number;
  engineerName?: string;
  jobStatusId?: number;
  jobStatusName?: string;
  scheduleDateEnd?: Date;
  estimatedDuration?: number;
}
