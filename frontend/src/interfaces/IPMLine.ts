import { IEntityBase } from "./IEntityBase";
import { IAsset } from "./IAsset";

export interface IPMLine extends IEntityBase {
  tenantId?: number;
  clientContractId: number;
  externalId?: number;
  description: string;
  visitsPerYear: number;
  firstServiceDate: string;
  estimatedDuration: number;
  jobSubTypeId: number;
  jobTypeId?: number | null;
  jobSubTypeName?: string | null;
  amountPerVisit: number;
  comments?: string | null;
  assetIds?: number[] | null;
  assets?: IAsset[] | null;
  effectiveDate?: string | null;
}
