import { IEntityBase } from "./IEntityBase";
export interface IAIReport extends IEntityBase {
  companyId?: number;
  title?: string;
  description?: string;
  rejectedReason?: string;
  goal?: string;
  status?: string;
  requestedByCompanyId?: number;
}

export default IAIReport;
