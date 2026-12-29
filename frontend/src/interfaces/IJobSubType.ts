import { IEntityBase } from "./IEntityBase";
import { IJobType } from "./IJobType";

export interface IJobSubType extends IEntityBase {
  name?: string;
  jobTypeId?: number;
  jobType?: IJobType;
  companyId?: number;
}
