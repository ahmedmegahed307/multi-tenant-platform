import { IJobClosingDelay } from "../interfaces/IJobClosingDelay";
import ResponseData from "../interfaces/IResponse";
import Api from "./api-fetch";

const jobClosingDelayApi = new Api<any>("/JobClosingDelay");

export const getAllJobClosingDelays = async ({ queryKey }: any) => {
  const [, { isActive, companyId }] = queryKey;
  const jobClosingDelays = await jobClosingDelayApi.getAll(isActive, companyId);
  return jobClosingDelays.data;
};

export const createJobClosingDelay = async (
  jobClosingDelayData: IJobClosingDelay,
) => {
  const newJobClosingDelay = await jobClosingDelayApi.post(jobClosingDelayData);
  return newJobClosingDelay;
};

export const updateJobClosingDelay = async (
  jobClosingDelayId: number,
  updatedData: any,
) => {
  const updatedJobClosingDelay = await jobClosingDelayApi.update(
    jobClosingDelayId,
    updatedData,
  );
  return updatedJobClosingDelay;
};

export const deleteJobClosingDelay = async (
  jobClosingDelayId: number,
): Promise<ResponseData> => {
  const responseData = await jobClosingDelayApi.delete(jobClosingDelayId);
  return responseData;
};
