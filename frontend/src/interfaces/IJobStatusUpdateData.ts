export interface IJobStatusUpdateData {
  id: number;
  jobId: number;
  status?: string;
  leadEngineerId?: number;
  assistantEngineersIds?: number[];
  cancelReason?: string;
  scheduleDate?: string;
}
