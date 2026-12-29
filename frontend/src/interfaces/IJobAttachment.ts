import { IEntityBase } from "./IEntityBase";
import { IUser } from "./IUser";

export interface IJobAttachment extends IEntityBase {
  fileType?: string;
  fileName?: string;
  fileURL?: string;
  jobId?: number;
  createdByUser?: IUser;
}
