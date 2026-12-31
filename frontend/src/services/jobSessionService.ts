import { IJobSession } from "../interfaces/IJobSession";
import ResponseData from "../interfaces/IResponse";
import Api from "./api-fetch";

const sessionApi = new Api<any>("/JobSession");

export const getAllSessions = async ({ queryKey }: any) => {
  const [, { isActive, tenantId }] = queryKey;
  const response = await sessionApi.getAll(isActive, tenantId);
  return response.data;
};

export const getSessionByJobId = async (
  jobId: number,
): Promise<IJobSession[]> => {
  const queryParams = {
    jobId: jobId,
  };
  const sessionApi = new Api<any>("/JobSession/GetAll");
  const response = await sessionApi.get(queryParams);
  return response.data;
};
export const updateSession = async (sessionId: number, updatedData: any) => {
  const updatedSession = await sessionApi.update(sessionId, updatedData);
  return updatedSession;
};

export const deleteSession = async (
  sessionId: number,
): Promise<ResponseData> => {
  const responseData = await sessionApi.delete(sessionId);
  return responseData;
};

export const createSession = async (sessionData: IJobSession) => {
  const newSession = await sessionApi.post(sessionData);
  return newSession;
};
