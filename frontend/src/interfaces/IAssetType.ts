import { IEntityBase } from "./IEntityBase";

export interface IAssetType extends IEntityBase {
  code?: string;
  name?: string;
  description?: string;
  companyId?: number;
  maintenanceSheetsId?: number[];
  isMSIncluded?: boolean;
}

export default IAssetType;
