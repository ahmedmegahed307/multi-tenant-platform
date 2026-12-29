import { useMutation, useQueryClient } from "@tanstack/react-query";
import Swal from "sweetalert2";
import { IProductCategory } from "../../../../interfaces/IProductCategory";
import {
  deleteProductCategory,
  updateProductCategory,
} from "../../../../services/productCategoryService";
import ResponseData from "../../../../interfaces/IResponse";
import { useToast } from "@chakra-ui/react";

const useProductCategoryMutation = (
  onUpdateOrDelete: () => void,
  isUpdate: boolean
) => {
  const queryClient = useQueryClient();
  const toast = useToast();

  return useMutation<ResponseData, Error, IProductCategory | number>(
    async (
      ProductCategory: IProductCategory | number
    ): Promise<ResponseData> => {
      if (isUpdate) {
        const id = (ProductCategory as IProductCategory).id;
        return await updateProductCategory(id ?? 0, ProductCategory);
      } else {
        const id = ProductCategory as number;
        return await deleteProductCategory(id);
      }
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: ["productCategoryList"],
        });
        // handle success
        toast({
          title: "Success",
          description: isUpdate
              ? "Category has been updated successfully!"
              : "Category has been deleted successfully!",
          status: "success",
          duration: 5000,
          position: "top",
          isClosable: true,
        });
        
        onUpdateOrDelete();
      },
      onError: (error: any) => {
       toast({
          title: "Error",
          description: error?.response?.data?.Message || error.message,
          status: "error",
          duration: 10000,
          position: "top",
          isClosable: true,
        });
      },
    }
  );
};

export default useProductCategoryMutation;
