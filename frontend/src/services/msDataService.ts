import { IMSData } from "../interfaces/IMaintenanceSheet";
import { IMSDatas } from "../interfaces/IJob";
import ResponseData from "../interfaces/IResponse";
import Api from "./api-fetch";

const msDataAPI = new Api<any>("/MSData");

export const updateMSData = async (msDataId: number, updatedData: any) => {
  const updatedMSData = await msDataAPI.update(msDataId, updatedData);
  return updatedMSData;
};

export const batchUpdate = async (updatedData: IMSDatas[]) => {
  const updateAPI = new Api<any>("/msData/BatchUpdate");

  const updatedMSData = await updateAPI.update(null, updatedData);
  return updatedMSData;
};

export const deleteMSData = async (msDataId: number): Promise<ResponseData> => {
  const responseData = await msDataAPI.delete(msDataId);
  return responseData;
};

export const createMSData = async (msData: IMSData[]) => {
  const createdAPI = new Api<any>("/msData/BatchCreate");

  const newMSData = await createdAPI.post(msData);
  return newMSData;
};

export const restoreMSData = async (msDataId: number) => {
  const restoreMSData = new Api<any>("/MSData/restore");
  const restoredMSData = await restoreMSData.restore(msDataId);
  return restoredMSData;
};
