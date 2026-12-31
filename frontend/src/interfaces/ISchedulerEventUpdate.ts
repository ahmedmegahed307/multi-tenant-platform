export interface ISchedulerEventUpdate {
  id?: number;
  tenantId?: number;
  createdByUserId?: number;
  modifiedByUserId?: number;
  eventType?: string;
  title?: string;
  startDate?: string;
  endDate?: string;
  description?: string;
  employeesId?: string;
  modifiedDate?: string;
}
