import Api from "./api-fetch";
import { IClientContract } from "../interfaces/IClientContract";
import ResponseData from "../interfaces/IResponse";

export const getAllClientContracts = async (
  clientId?: number,
  isActive?: boolean,
): Promise<IClientContract[]> => {
  const params: Record<string, number | boolean> = {};

  if (clientId !== undefined) {
    params.clientId = clientId;
  }

  if (isActive !== undefined) {
    params.isActive = isActive;
  }

  const api = new Api<IClientContract>("/ClientContract");

  const response = await api.get(params);

  return response.data;
};

export const getClientContractById = async (
  id: number,
): Promise<IClientContract> => {
  const api = new Api<IClientContract>(`/ClientContract/${id}`);

  const response = await api.get();

  return response.data;
};

export const createClientContract = async (
  data: IClientContract,
): Promise<ResponseData> => {
  const api = new Api<IClientContract>("/ClientContract");

  return await api.post(data);
};

export const updateClientContract = async (
  id: number,
  data: IClientContract,
): Promise<ResponseData> => {
  const api = new Api<IClientContract>("/ClientContract");

  return await api.update(id, data);
};

export const deleteClientContract = async (
  id: number,
): Promise<ResponseData> => {
  const api = new Api<IClientContract>("/ClientContract");

  return await api.delete(id);
};

export const updateClientContractStatus = async (
  id: number,
  isActive: boolean,
): Promise<ResponseData> => {
  const api = new Api<null>(
    `/ClientContract/${id}/Status?isActive=${isActive}`,
  );

  return await api.update(null, null);
};
