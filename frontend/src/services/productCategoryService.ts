import { IProductCategory } from "../interfaces/IProductCategory";
import ResponseData from "../interfaces/IResponse";
import Api from "./api-fetch";

const ProductCategoryApi = new Api<any>("/Category");

export const getAllProductCategories = async ({ queryKey }: any) => {
  const [, { isActive, tenantId }] = queryKey;
  const ProductCategorys = await ProductCategoryApi.getAll(isActive, tenantId);
  return ProductCategorys.data;
};

export const updateProductCategory = async (
  ProductCategoryId: number,
  updatedData: any,
) => {
  const updatedProductCategory = await ProductCategoryApi.update(
    ProductCategoryId,
    updatedData,
  );
  return updatedProductCategory;
};

export const deleteProductCategory = async (
  ProductCategoryId: number,
): Promise<ResponseData> => {
  const responseData = await ProductCategoryApi.delete(ProductCategoryId);
  return responseData;
};

export const createProductCategory = async (
  ProductCategoryData: IProductCategory,
) => {
  const newProductCategory = await ProductCategoryApi.post(ProductCategoryData);
  return newProductCategory;
};
