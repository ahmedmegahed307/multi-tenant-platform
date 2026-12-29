import { IEntityBase } from "./IEntityBase";

export interface IJobStatus extends IEntityBase {
  statusCode?: string;
  status?: string;
}
