export type PMGenerationOutcome =
  | "Ready"
  | "Pending"
  | "Created"
  | "AlreadyGenerated"
  | "Skipped"
  | "Failed";

export type PMGenerationStatus =
  | "Running"
  | "Completed"
  | "CompletedWithErrors"
  | "Incomplete";

export interface IPMGenerationRunItem {
  id?: number;
  companyId?: number;
  pmGenerationRunId?: number;
  pmVisitId: number;
  pmLineId: number;
  pmLineExternalId: number;
  clientContractId: number;
  visitExternalId: number;
  contractRef: string;
  description: string;
  clientName?: string | null;
  plannedDate: string;
  estimatedDuration: number;
  outcome: PMGenerationOutcome;
  jobId?: number | null;
  jobExternalId?: number | null;
  message?: string | null;
  canGenerate: boolean;
}

export interface IPMGenerationRun {
  id: number;
  companyId: number;
  year: number;
  month: number;
  isSingleVisit: boolean;
  startedAt: string;
  completedAt?: string | null;
  createdByUserId?: number | null;
  status: PMGenerationStatus;
  totalVisits: number;
  createdCount: number;
  alreadyGeneratedCount: number;
  skippedCount: number;
  failedCount: number;
  pendingCount: number;
  items: IPMGenerationRunItem[];
}
