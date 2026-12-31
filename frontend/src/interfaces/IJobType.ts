import { IEntityBase } from "./IEntityBase";
import { IJobSubType } from "./IJobSubType";

export interface IJobType extends IEntityBase {
  name?: string;
  tenantId?: number;
  jobSubTypes?: IJobSubType[];
}
