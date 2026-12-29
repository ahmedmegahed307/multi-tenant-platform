import Api from "./api-fetch";
import { IPMVisit } from "../interfaces/IPMVisit";
import ResponseData from "../interfaces/IResponse";

export const getPMVisitsByLineId = async (
  pmLineId: number,
): Promise<IPMVisit[]> => {
  const api = new Api<IPMVisit>(`/PMLine/${pmLineId}/Visits`);

  const response = await api.get();

  return response.data;
};

export const getPMVisitById = async (id: number): Promise<IPMVisit> => {
  const api = new Api<IPMVisit>(`/PMVisit/${id}`);

  const response = await api.get();

  return response.data;
};

export const updatePMVisit = async (
  id: number,
  data: IPMVisit,
): Promise<ResponseData> => {
  const api = new Api<IPMVisit>("/PMVisit");

  return await api.update(id, data);
};

export const recalculatePMVisits = async (
  pmLineId: number,
  throughDate?: string,
): Promise<ResponseData> => {
  const query = throughDate
    ? `?throughDate=${encodeURIComponent(throughDate)}`
    : "";

  const api = new Api<null>(`/PMLine/${pmLineId}/RecalculateVisits${query}`);

  return await api.postQuery();
};
