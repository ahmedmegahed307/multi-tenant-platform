import { IEntityBase } from "./IEntityBase";
import { ICreatedByUser } from "./ICreatedByUser";
import { IJobActionType } from "./IJobActionType";

export interface IJobAction extends IEntityBase {
  source?: string;
  actionDate?: Date;
  comments?: string;
  createdByUser?: ICreatedByUser;
  jobActionType?: IJobActionType;
  jobActionTypeId?: number;
  jobId: number;
}
