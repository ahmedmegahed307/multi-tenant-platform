import { IEntityBase } from "./IEntityBase";

export interface IJobClosingDelay extends IEntityBase {
  reason: string;
  tenantId: number;
}

export default IJobClosingDelay;
