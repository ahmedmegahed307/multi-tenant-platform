import AssetManufacturer from "./IAssetManufacturer";
import AssetModel from "./IAssetModel";
import AssetType from "./IAssetType";
import { IClient } from "./IClient";

export interface IAssetCreationData {
  assetModels: AssetModel[];
  assetTypes: AssetType[];
  assetManufacturers: AssetManufacturer[];
  clients: IClient[];
}
