import { useMutation, useQueryClient } from "@tanstack/react-query";
import Swal from "sweetalert2";
import { IProductCategory } from "../../../../interfaces/IProductCategory";
import { createProductCategory } from "../../../../services/productCategoryService";
import ResponseData from "../../../../interfaces/IResponse";
import { useToast } from "@chakra-ui/react";

const useCreateProductCategory = (OnClose: () => void) => {
  const queryClient = useQueryClient();
  const toast = useToast();

  return useMutation<ResponseData, Error, IProductCategory>(
    async (ProductCategory: IProductCategory): Promise<ResponseData> => {
      return await createProductCategory(ProductCategory);
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: ["productCategoryList"],
        });
        // handle success
        toast({
          title: "Success",
          description: "Category has been Created successfully!",
          status: "success",
          duration: 5000,
          position: "top",
          isClosable: true,
        });
        OnClose();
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

export default useCreateProductCategory;
