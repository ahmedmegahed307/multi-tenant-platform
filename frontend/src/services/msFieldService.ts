import { IMSField, IReorderMSField } from "../interfaces/IMaintenanceSheet";

import ResponseData from "../interfaces/IResponse";
import Api from "./api-fetch";

const msFieldAPI = new Api<any>("/MSField");

export const updateMSField = async (msFieldId: number, updatedData: any) => {
  const updatedMSField = await msFieldAPI.update(msFieldId, updatedData);

  return updatedMSField;
};

export const reorderMSField = async (data: IReorderMSField) => {
  const reorderAPI = new Api<any>("/MSField/reorder");

  return await reorderAPI.update(0, data);
};

export const deleteMSField = async (
  msFieldId: number,
): Promise<ResponseData> => {
  const responseData = await msFieldAPI.delete(msFieldId);

  return responseData;
};

export const createMSField = async (msFieldData: IMSField) => {
  const newMSField = await msFieldAPI.post(msFieldData);

  return newMSField;
};

export const restoreMSField = async (msFieldId: number) => {
  const restoreMS = new Api<any>("/MSField/restore");

  const restoredMS = await restoreMS.restore(msFieldId);

  return restoredMS;
};
