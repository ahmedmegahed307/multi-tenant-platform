import { IEntityBase } from "./IEntityBase";

export interface IClientContract extends IEntityBase {
  companyId?: number;
  clientId: number;
  clientName?: string | null;
  contractRef: string;
  poNumber?: string | null;
  description?: string | null;
  startDate: string;
  expiryDate?: string | null;
  additionalInformation?: string | null;
}
