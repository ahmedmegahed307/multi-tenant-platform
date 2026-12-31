export interface ISchedulerEventCreate {
  tenantId: number;
  eventType?: string;
  title?: string;
  startDate: string;
  endDate: string;
  description?: string;
  employeesId?: string;
  createdByUserId?: number;
}
