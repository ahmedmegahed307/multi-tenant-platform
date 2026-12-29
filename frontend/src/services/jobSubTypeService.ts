import { IJobSubType } from "../interfaces/IJobSubType";
import ResponseData from "../interfaces/IResponse";
import Api from "./api-fetch";

const SubTypeApi = new Api<any>("/JobSubType");

export const getAllSubTypes = async ({ queryKey }: any) => {
  const [, { isActive, companyId }] = queryKey;
  const getAllSubTypes = new Api<any>("/JobSubType/GetAll");

  const SubTypes = await getAllSubTypes.getAll(isActive, companyId);
  return SubTypes.data;
};
export const getAllSubTypesByTypeId = async (
  typeId: number,
): Promise<IJobSubType[]> => {
  const queryParams = {
    typeId: typeId,
  };
  const SubTypesApi = new Api<any>("/JobSubType/GetAllByJobTypeId");
  const SubTypes = await SubTypesApi.get(queryParams);
  return SubTypes.data;
};
export const updateSubType = async (SubTypeId: number, updatedData: any) => {
  const updatedSubType = await SubTypeApi.update(SubTypeId, updatedData);
  return updatedSubType;
};

export const deleteSubType = async (
  SubTypeId: number,
): Promise<ResponseData> => {
  const responseData = await SubTypeApi.delete(SubTypeId);
  return responseData;
};

export const createSubType = async (SubTypeData: IJobSubType) => {
  const newSubType = await SubTypeApi.post(SubTypeData);
  return newSubType;
};
