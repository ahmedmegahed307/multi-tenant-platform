import { IEntityBase } from "./IEntityBase";

export interface IAssetModel extends IEntityBase {
  code?: string;
  name?: string;
  description?: string;
  companyId?: number;
  assetTypeId?: number;
}

export default IAssetModel;
