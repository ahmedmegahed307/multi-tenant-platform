import { IUser } from "./IUser";

export interface IJobSession {
  id?: number;
  jobId?: number;
  mode?: string;
  scheduleDate?: string;
  scheduleDateOrigin?: string;
  jobSessionStatusId?: number;
  jobSessionStatus?: IJobSessionStatus;
  engineerAssigned?: IUser;
  isTraveling?: boolean;
  isWorking?: boolean;
  travelStart?: string;
  travelStartOrigin?: string;
  travelEnd?: string;
  travelEndOrigin?: string;
  workStart?: string;
  workStartOrigin?: string;
  workEnd?: string;
  workEndOrigin?: string;
  modifiedDate?: string;
  createdByUserId?: number;
  engineerAssignedId?: number;
  includeInWorkDocket?: boolean;
  isActive?: boolean;
}
interface IJobSessionStatus {
  id?: number;
  status?: string;
}
