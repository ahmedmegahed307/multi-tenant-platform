import { ITenant } from "../interfaces/ITenant";
import ResponseData from "../interfaces/IResponse";
import Api from "./api-fetch";

const tenantApi = new Api<any>("/Tenant");

export const getAllCompanies = async ({ queryKey }: any) => {
  const [, { isActive, tenantId }] = queryKey;
  const companies = await tenantApi.getAll(isActive, tenantId);
  return companies.data;
};
export const getTenantById = async (id: number): Promise<ITenant> => {
  const GetByIdApi = await new Api<any>("/Tenant/" + id).get();
  return GetByIdApi.data;
};
export const updateTenant = async (tenantId: number, updatedData: any) => {
  const updatedTenant = await tenantApi.update(tenantId, updatedData);
  return updatedTenant;
};

export const deleteTenant = async (tenantId: number): Promise<ResponseData> => {
  const responseData = await tenantApi.delete(tenantId);
  return responseData;
};

export const createTenant = async (tenantData: ITenant) => {
  const newTenant = await tenantApi.post(tenantData);
  return newTenant;
};

export const deleteTenantLogo = async (
  tenantId: number,
): Promise<ResponseData> => {
  const tenantLogoAPI = new Api<any>(`/Tenant/DeleteLogo`);
  const responseData = await tenantLogoAPI.delete(tenantId);
  return responseData;
};

export const updateTenantLogo = async (tenantId: number, file: File) => {
  const formData = new FormData();
  formData.append("tenantLogo", file);

  const tenantLogoAPI = new Api<any>(`/Tenant/${tenantId}/UploadLogo`);
  const newLogo = await tenantLogoAPI.updateMultiForm(null, formData);
  return newLogo;
};
