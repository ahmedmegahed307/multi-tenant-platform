import { IAITextProcessingRequest } from "../interfaces/IAITextProcessingRequest";
import { IJob } from "../interfaces/IJob";
import { tableData } from "../store/DynamicReportSore";
import Api from "./api-fetch";

export const textProcessingRequest = async (
  request: IAITextProcessingRequest
) => {
  const processText = new Api<any>("/OpenAI/ProcessText");
  const result = await processText.post(request);
  return result;
};

export const createJobByAI = async (jobData: IJob) => {
  const createJob = new Api<any>("/OpenAI/createJobByAI");
  const result = await createJob.post(jobData);
  return result;
};

export const jobPerformanceReport = async (companyId: number): Promise<any> => {
  const queryParams = {
    companyId: companyId,
  };
  const api = new Api<any>("/OpenAI/JobPerformanceReport");
  const response = await api.get(queryParams);
  return response.data;
};
export const engineerPerformanceReport = async (
  companyId: number
): Promise<any> => {
  const queryParams = {
    companyId: companyId,
  };
  const api = new Api<any>("/OpenAI/EngineerPerformanceReport");
  const response = await api.get(queryParams);
  return response.data;
};

export const travelVSWorkTimeReport = async (
  companyId: number
): Promise<any> => {
  const queryParams = {
    companyId: companyId,
  };
  const api = new Api<any>("/OpenAI/TravelVSWorkTimeReport");
  const response = await api.get(queryParams);
  return response.data;
};

export const maintenenceSheetReport = async (
  companyId: number
): Promise<any> => {
  const queryParams = {
    companyId: companyId,
  };
  const api = new Api<any>("/OpenAI/MaintenenceSheetReport");
  const response = await api.get(queryParams);
  return response.data;
};

export const locationReport = async (companyId: number): Promise<any> => {
  const queryParams = {
    companyId: companyId,
  };
  const api = new Api<any>("/OpenAI/LocationReport");
  const response = await api.get(queryParams);
  return response.data;
};

export const systemAnalysisReport = async (companyId: number): Promise<any> => {
  const queryParams = {
    companyId: companyId,
  };
  const api = new Api<any>("/OpenAI/SystemAnalysisReport");
  const response = await api.get(queryParams);
  return response.data;
};
