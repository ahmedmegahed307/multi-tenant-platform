import { IEntityBase } from "./IEntityBase";

export interface IPMVisit extends IEntityBase {
  companyId?: number;
  pmLineId: number;
  externalId?: number;
  occurrenceDate: string;
  plannedDate: string;
  estimatedDuration: number;
  isGenerated?: boolean;
  generatedAt?: string | null;
  generatedByUserId?: number | null;
  jobId?: number | null;
  jobExternalId?: number | null;
  poNumber?: string | null;
  amountPerVisit?: number | null;
}
