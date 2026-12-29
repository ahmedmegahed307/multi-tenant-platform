import { IEntityBase } from "./IEntityBase";
import { IJobSubType } from "./IJobSubType";

export interface IJobType extends IEntityBase {
  name?: string;
  companyId?: number;
  jobSubTypes?: IJobSubType[];
}
