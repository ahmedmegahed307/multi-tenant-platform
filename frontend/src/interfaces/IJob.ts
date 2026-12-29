import { IEntityBase } from "./IEntityBase";
import { IJobSession } from "./IJobSession";
import { IMaintenanceSheet } from "./IMaintenanceSheet";
import { IJobAction } from "./IJobAction";
import { IJobAttachment } from "./IJobAttachment";
import { IJobIssue } from "./IJobIssue";
import { IJobPart } from "./IJobPart";
import { IJobStatus } from "./IJobStatus";
import { IJobSubType } from "./IJobSubType";
import { IJobType } from "./IJobType";
import { IPriority } from "./IPriority";
import { IUser } from "./IUser";
import { IClient } from "./IClient";
import { IContact } from "./IContact";
import { IChecklist } from "./IChecklist";
import { IJobClosingDelay } from "./IJobClosingDelay";
import { IAsset } from "./IAsset";

export interface IJob extends IEntityBase {
  companyId?: number;
  externalId?: number;
  clientId?: number | null;
  siteId?: number | null;
  pmVisitId?: number | null;
  contactId?: number | null;
  addressId?: number | null;
  jobTypeId?: number | null;
  jobSubTypeId?: number | null;
  description?: string | null;
  cancelReason?: string | null;
  instruction?: string | null;
  engineerSignature?: string | null;
  engineerNameOnSignature?: string | null;
  clientSignature?: string | null;
  clientNameOnSignature?: string | null;
  companyTermsAndConditions?: string | null;
  customerPO?: string | null;

  leadEngineerId?: number | null;
  techComments?: string | null;
  jobStatusId?: number | null;
  jobPriorityId?: number | null;
  jobDate?: Date | null;
  scheduleDateEnd?: string | null;
  assignedDate?: Date | null;
  modifiedDate?: Date | null;
  estimatedDuration?: number | null;
  latitude?: number | null;
  longitude?: number | null;
  jobType?: IJobType | null;
  jobSubType?: IJobSubType | null;
  client?: IClient | null;
  contact?: IContact | null;
  leadEngineer?: IUser | null;
  jobPriority?: IPriority | null;
  jobParts?: IJobPart[] | null;
  checklists?: IChecklist[] | null;
  jobSessions?: IJobSession[] | null;
  jobStatus?: IJobStatus | null;
  jobIssueCreateDto?: any[] | null;
  filesToUpload?: File[] | null;
  jobActions?: IJobAction[] | null;
  jobIssues?: IJobIssue[] | null;
  jobAttachments?: IJobAttachment[] | null;
  jobMSs?: IJobMSs[] | null;
  engineerIds?: number[] | null;
  linkedJobExternalIds?: number[];
  linkedJobs?: ILinkedJob[];
  jobClosingDelayId?: number | null;
  jobClosingDelay?: IJobClosingDelay | null;
}

export interface IJobMSs extends IEntityBase {
  maintenanceSheet: IMaintenanceSheet;
  msDatas: IMSDatas[];
  source?: string;
  isCompleted?: boolean;
  jobId?: number;

  // Asset-specific maintenance sheet
  assetId?: number | null;
  asset?: IAsset | null;
}

export interface IMSDatas extends IEntityBase {
  jobMSId?: number;
  dataValue?: string;
  comment?: string;
  msFieldId?: number;
}

export interface ILinkedJob {
  id: number;
  externalId?: number | null;
}
