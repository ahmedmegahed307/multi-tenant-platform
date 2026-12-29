import Api from "./api-fetch";
import { IPMLine } from "../interfaces/IPMLine";
import ResponseData from "../interfaces/IResponse";

export const getPMLinesByContractId = async (
  contractId: number,
): Promise<IPMLine[]> => {
  const api = new Api<IPMLine>(`/PMLine/Contract/${contractId}`);

  const response = await api.get();

  return response.data;
};

export const getPMLineById = async (id: number): Promise<IPMLine> => {
  const api = new Api<IPMLine>(`/PMLine/${id}`);

  const response = await api.get();

  return response.data;
};

export const createPMLine = async (data: IPMLine): Promise<ResponseData> => {
  const api = new Api<IPMLine>("/PMLine");

  return await api.post(data);
};

export const updatePMLine = async (
  id: number,
  data: IPMLine,
): Promise<ResponseData> => {
  const api = new Api<IPMLine>("/PMLine");

  return await api.update(id, data);
};
