export interface IEngineerLocation {
  id: number;
  engineerId: number;
  engineerName?: string | null;
  tenantId: number;
  latitude: number;
  longitude: number;
  action: string;
  actionDate: string;
  jobId?: number | null;
  jobSessionId?: number | null;
}

export default IEngineerLocation;
