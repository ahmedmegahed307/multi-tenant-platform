import { JobQueryFormData } from "../Pages/Reports/JobQuery/JobQuery";
import { TimeSheetFormData } from "../Pages/Reports/TimeSheet/TimeSheet";
import { IJob } from "../interfaces/IJob";
import Api from "./api-fetch";

export const GetJobQueryData = async (
  jobQueryFormData: JobQueryFormData,
): Promise<IJob[]> => {
  const queryParams = {
    companyId: jobQueryFormData.companyId,
    dateFrom: jobQueryFormData.dateFrom.toString(),
    dateTo: jobQueryFormData.dateTo.toString(),
    jobTypeId: jobQueryFormData.jobTypeId,
    jobSubTypeId: jobQueryFormData.jobSubTypeId,
    jobStatusId: jobQueryFormData.jobStatusId,
    jobPriorityId: jobQueryFormData.jobPriorityId,
    clientId: jobQueryFormData.clientId,
  };
  const jobQueryApi = new Api<any>("/Report/GetJobQueryData");
  const response = await jobQueryApi.get(queryParams);
  return response.data;
};
export const GetTimeSheetData = async (
  timeSheetFormData: TimeSheetFormData,
): Promise<any[]> => {
  const queryParams = {
    companyId: timeSheetFormData.companyId,
    dateFrom: timeSheetFormData.dateFrom.toString(),
    dateTo: timeSheetFormData.dateTo.toString(),
    engineersId: timeSheetFormData.engineersId
      ? timeSheetFormData.engineersId
      : null,
  };

  const timeSheetApi = new Api<any>("/Report/GetTimeSheetData");
  const response = await timeSheetApi.post(queryParams);
  return response.data;
};
