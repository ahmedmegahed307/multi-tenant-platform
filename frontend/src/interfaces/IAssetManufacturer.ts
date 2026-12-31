import { IEntityBase } from "./IEntityBase";

export interface IAssetManufacturer extends IEntityBase {
  name?: string;
  code?: string;
  description?: string;
  tenantId: number;
}

export default IAssetManufacturer;
