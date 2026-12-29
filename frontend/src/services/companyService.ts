import { ICompany } from "../interfaces/ICompany";
import ResponseData from "../interfaces/IResponse";
import Api from "./api-fetch";

const companyApi = new Api<any>("/Company");

export const getAllCompanies = async ({ queryKey }: any) => {
  const [, { isActive, companyId }] = queryKey;
  const companies = await companyApi.getAll(isActive, companyId);
  return companies.data;
};
export const getCompanyById = async (id: number): Promise<ICompany> => {
  const GetByIdApi = await new Api<any>("/Company/" + id).get();
  return GetByIdApi.data;
};
export const updateCompany = async (companyId: number, updatedData: any) => {
  const updatedCompany = await companyApi.update(companyId, updatedData);
  return updatedCompany;
};

export const deleteCompany = async (
  companyId: number,
): Promise<ResponseData> => {
  const responseData = await companyApi.delete(companyId);
  return responseData;
};

export const createCompany = async (companyData: ICompany) => {
  const newCompany = await companyApi.post(companyData);
  return newCompany;
};

export const deleteCompanyLogo = async (
  companyId: number,
): Promise<ResponseData> => {
  const companyLogoAPI = new Api<any>(`/Company/DeleteLogo`);
  const responseData = await companyLogoAPI.delete(companyId);
  return responseData;
};

export const updateCompanyLogo = async (companyId: number, file: File) => {
  const formData = new FormData();
  formData.append("companyLogo", file);

  const companyLogoAPI = new Api<any>(`/Company/${companyId}/UploadLogo`);
  const newLogo = await companyLogoAPI.updateMultiForm(null, formData);
  return newLogo;
};
