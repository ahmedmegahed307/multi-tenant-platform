import { IEntityBase } from "./IEntityBase";

export interface IJobClosingDelay extends IEntityBase {
  reason: string;
  companyId: number;
}

export default IJobClosingDelay;
