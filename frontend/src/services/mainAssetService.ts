import { IAsset } from "../interfaces/IAsset";
import ResponseData from "../interfaces/IResponse";
import Api from "./api-fetch";
import useAuthStore from "../store/AuthStore";

const AssetApi = new Api<any>("/Asset");

export const getAllAssets = async ({ queryKey }: any) => {
  const [, { isActive, companyId }] = queryKey;
  const Assets = await AssetApi.getAll(isActive, companyId);
  return Assets.data;
};
export const getAllAssetsByClientId = async (
  clientId: number,
): Promise<IAsset[]> => {
  const { user } = useAuthStore();
  const queryParams = {
    clientId: clientId,
    companyId: user.companyId,
  };
  const assetsApi = new Api<any>("/Asset/GetAllByClientId");
  const assets = await assetsApi.get(queryParams);
  return assets.data;
};

export const updateAsset = async (AssetId: number, updatedData: any) => {
  const updatedAsset = await AssetApi.update(AssetId, updatedData);
  return updatedAsset;
};

export const deleteAsset = async (AssetId: number): Promise<ResponseData> => {
  const responseData = await AssetApi.delete(AssetId);
  return responseData;
};

export const createAsset = async (AssetData: IAsset) => {
  const newAsset = await AssetApi.post(AssetData);
  return newAsset;
};
