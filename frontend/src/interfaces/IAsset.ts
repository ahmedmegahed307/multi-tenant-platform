import { IEntityBase } from "./IEntityBase";

export interface IAsset extends IEntityBase {
  serialNo?: string;
  tagNo?: string;
  quantity?: number;
  description?: string;
  location?: string;
  areaServing?: string;
  assetTypeId?: number;
  assetTypeName?: string;
  assetManufacturerId?: number;
  assetModelId?: number;
  companyId?: number;
  clientId?: number;
}

export default IAsset;
