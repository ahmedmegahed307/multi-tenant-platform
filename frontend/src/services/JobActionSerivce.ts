import { IJobAction } from "../interfaces/IJobAction";
import Api from "./api-fetch";

export const createJobAction = async (jobAction: IJobAction) => {
  const jobActionAPI = new Api<any>("/JobAction/Create");

  const newJobAction = await jobActionAPI.post(jobAction);
  return newJobAction;
};

export const getJobHistory = async (id: number): Promise<IJobAction[]> => {
  const response = await new Api<any>("/JobAction?jobId=" + id).get();
  return response.data;
};
