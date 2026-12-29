import { IEntityBase } from "./IEntityBase";
import { IChecklist } from "./IChecklist";
import { IChecklistFieldType } from "./IChecklistFieldType";
import { IAsset } from "./IAsset";
import { IJob } from "./IJob";
import { IUser } from "./IUser";

export interface IChecklistData extends IEntityBase {
  checklistId?: number;
  checklistFieldTypeId?: number;
  engineerId?: number;
  assetId?: number | null;
  jobId?: number | null;
  value?: string;

  // Virtual relationships
  checklist?: IChecklist;
  checklistFieldType?: IChecklistFieldType;
  engineer?: IUser;
  asset?: IAsset;
  job?: IJob;
}
