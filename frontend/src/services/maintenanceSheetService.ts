import { IMaintenanceSheet } from "../interfaces/IMaintenanceSheet";
import ResponseData from "../interfaces/IResponse";
import Api from "./api-fetch";
import useAuthStore from "../store/AuthStore";

const maintenanceSheetApi = new Api<any>("/MaintenanceSheet");

// Fetch all MaintenanceSheets

export const getAllMaintenanceSheets = async ({ queryKey }: any) => {
  const [, { isActive, companyId }] = queryKey;
  const MaintenanceSheets = await maintenanceSheetApi.getAll(
    isActive,
    companyId,
  );
  return MaintenanceSheets.data;
};

// Update a MaintenanceSheet
export const updateMaintenanceSheet = async (
  MaintenanceSheetId: number,
  updatedData: any,
) => {
  const updatedMaintenanceSheet = await maintenanceSheetApi.update(
    MaintenanceSheetId,
    updatedData,
  );
  return updatedMaintenanceSheet;
};

// Delete a MaintenanceSheet
export const deleteMaintenanceSheet = async (
  MaintenanceSheetId: number,
): Promise<ResponseData> => {
  const responseData = await maintenanceSheetApi.delete(MaintenanceSheetId);
  return responseData;
};

export const createMaintenanceSheet = async (
  MaintenanceSheetData: IMaintenanceSheet,
) => {
  const newMaintenanceSheet =
    await maintenanceSheetApi.post(MaintenanceSheetData);
  return newMaintenanceSheet;
};

export const restoreMaintenanceSheet = async (maintenanceSheetId: number) => {
  const restoreMS = new Api<any>("/MaintenanceSheet/restore");
  const restoredMS = await restoreMS.restore(maintenanceSheetId);
  return restoredMS;
};

export const getMSById = async (id: number): Promise<IMaintenanceSheet> => {
  const { user } = useAuthStore();
  const GetByIdApi = await new Api<any>("/MaintenanceSheet/" + id).getAll(
    undefined,
    user.companyId,
  );
  return GetByIdApi.data;
};
