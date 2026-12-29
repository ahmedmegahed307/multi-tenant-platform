import { IJobMSs } from "../interfaces/IJob";
import { IJobIssue } from "../interfaces/IJobIssue";
import ResponseData from "../interfaces/IResponse";
import Api from "./api-fetch";

const jobMSAPI = new Api<any>("/JobMS");

export const getJobMSByJobId = async (jobId: number): Promise<IJobMSs[]> => {
  const queryParams = {
    jobId: jobId,
  };
  const api = new Api<any>("/JobMS/GetAll");
  const response = await api.get(queryParams);
  return response.data;
};

export const getJobMSById = async (id: number): Promise<IJobMSs> => {
  const api = new Api<any>(`/JobMS/${id}`);
  const response = await api.get();
  return response.data;
};
