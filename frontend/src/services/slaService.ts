import ResponseData from "../interfaces/IResponse";
import { ISLA } from "../interfaces/ISLA";
import Api from "./api-fetch";

const slaService = new Api<any>("/SLA");

export const getAllSLAs = async ({ queryKey }: any) => {
  const [, { isActive, companyId }] = queryKey;
  const slas = await slaService.getAll(isActive, companyId);
  return slas.data;
};

export const createSLA = async (slaData: ISLA) => {
  const newSLA = await slaService.post(slaData);
  return newSLA;
};

export const updateSLA = async (slaId: number, updatedData: any) => {
  const updatedSLA = await slaService.update(slaId, updatedData);
  return updatedSLA;
};

export const deleteSLA = async (slaId: number): Promise<ResponseData> => {
  const responseData = await slaService.delete(slaId);
  return responseData;
};
