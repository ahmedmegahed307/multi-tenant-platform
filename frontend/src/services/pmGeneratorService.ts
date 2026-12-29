import Api from "./api-fetch";
import {
  IPMGenerationRun,
  IPMGenerationRunItem,
} from "../interfaces/IPMGenerationRun";

export const previewPMGeneration = async (
  year: number,
  month: number,
): Promise<IPMGenerationRunItem[]> => {
  const api = new Api<null>(`/PMGenerator/Preview?year=${year}&month=${month}`);

  const response = await api.postQuery();

  return response.data;
};

export const generatePMJobs = async (
  year: number,
  month: number,
): Promise<IPMGenerationRun> => {
  const api = new Api<null>(
    `/PMGenerator/Generate?year=${year}&month=${month}`,
  );

  const response = await api.postQuery();

  return response.data;
};

export const generatePMVisit = async (
  pmVisitId: number,
): Promise<IPMGenerationRun> => {
  const api = new Api<null>(`/PMGenerator/GenerateVisit/${pmVisitId}`);

  const response = await api.postQuery();

  return response.data;
};

export const getPMGenerationHistory = async (
  year?: number,
  month?: number,
): Promise<IPMGenerationRun[]> => {
  const params: Record<string, number> = {};

  if (year !== undefined) {
    params.year = year;
  }

  if (month !== undefined) {
    params.month = month;
  }

  const api = new Api<null>("/PMGenerator/History");

  const response = await api.get(params);

  return response.data;
};

export const getPMGenerationHistoryById = async (
  id: number,
): Promise<IPMGenerationRun> => {
  const api = new Api<null>(`/PMGenerator/History/${id}`);

  const response = await api.get();

  return response.data;
};
