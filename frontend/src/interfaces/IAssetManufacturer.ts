import { IEntityBase } from "./IEntityBase";

export interface IAssetManufacturer extends IEntityBase {
  name?: string;
  code?: string;
  description?: string;
  companyId: number;
}

export default IAssetManufacturer;
