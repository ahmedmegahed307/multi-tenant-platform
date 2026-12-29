import { IEntityBase } from "./IEntityBase";
import { IAsset } from "./IAsset";
import { IUser } from "./IUser";
import { IJobSession } from "./IJobSession";

export interface IJobIssue extends IEntityBase {
  issue?: string;
  assignedEngId?: number;
  jobSessionId?: number;
  asset?: IAsset | null;
  assignedEng?: IUser;
  jobSession?: IJobSession;
  assetId?: number | null;
  assetName?: string;

  // Multiple assets
  assetIds?: number[];
  assets?: IAsset[];

  priority?: string;
  jobId?: number;
  description?: string;
  jobIssuePriority?: string;
  resolution?: string;
  resolved?: boolean;
  createdOn?: string;
}
