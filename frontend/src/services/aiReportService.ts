import IAIReport from "../interfaces/IAIReport";
import ResponseData from "../interfaces/IResponse";
import Api from "./api-fetch";

const aiReportpi = new Api<any>("/AIReport");

export const getAllAIReports = async ({ queryKey }: any) => {
  const [, { isActive, companyId }] = queryKey;
  const response = await aiReportpi.getAll(isActive, companyId);
  return response.data;
};

export const updateAIReport = async (aiReportId: number, updatedData: any) => {
  const updatedAIReport = await aiReportpi.update(aiReportId, updatedData);
  return updatedAIReport;
};

export const deleteAIReport = async (
  aiReportId: number
): Promise<ResponseData> => {
  const responseData = await aiReportpi.delete(aiReportId);
  return responseData;
};

export const createAIReport = async (aiReportData: IAIReport) => {
  const newAIReport = await aiReportpi.post(aiReportData);
  return newAIReport;
};

export const updateStatus = async (aiReport: IAIReport) => {
  const api = new Api<any>("/AIReport/UpdateStatus");
  const result = await api.post(aiReport);
  return result;
};
export const restoreAIReport = async (aiReportId: number) => {
  const restoreAIReport = new Api<any>("/AIReport/restore");
  const response = await restoreAIReport.restore(aiReportId);
  return response;
};
