import { IEntityBase } from "./IEntityBase";

export interface ISLA extends IEntityBase {
  priority: string;
  companyId: number;
  completionTimeTarget: number;
}

export interface ISLABreach {
  id: number;
  externalId: number | null;
  client: string | null;
  engineer: string | null;
  priority: string;
  loggedAt: string;
  deadlineAt: string;
  completionTimeTarget: number;
  remainingMinutes: number;
  isBreached: boolean;
}
export default ISLA;
