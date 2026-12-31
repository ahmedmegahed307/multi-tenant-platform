import IEngineerLocation from "../interfaces/IEngineerLocaton";
import Api from "./api-fetch";

const engineerLocationApi = new Api<any>(
  "/Mobile/GetLatestEngineerLocationsToday",
);

export const getLatestEngineerLocationsToday = async (
  tenantId: number,
): Promise<IEngineerLocation[]> => {
  const queryParams = {
    tenantId: tenantId,
  };

  const response = await engineerLocationApi.get(queryParams);

  return response.data;
};
