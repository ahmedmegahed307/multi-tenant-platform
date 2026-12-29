import { useMutation, useQueryClient } from "@tanstack/react-query";
import Swal from "sweetalert2";
import { IProduct } from "../../../../interfaces/IProduct";
import {
  deleteProduct,
  updateProduct,
} from "../../../../services/mainProductService";
import ResponseData from "../../../../interfaces/IResponse";
import { useToast } from "@chakra-ui/react";

const useProductMutation = (
  onUpdateOrDelete: () => void,
  isUpdate: boolean
) => {
  const queryClient = useQueryClient();
  const toast = useToast();

  return useMutation<ResponseData, Error, IProduct | number>(
    async (Product: IProduct | number): Promise<ResponseData> => {
      if (isUpdate) {
        const id = (Product as IProduct).id;
        return await updateProduct(id ?? 0, Product);
      } else {
        const id = Product as number;
        return await deleteProduct(id);
      }
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: ["productList"],
        });
        // handle success
        
        toast({
          title: "Success",
          description: isUpdate
            ? "Product has been updated successfully!"
            : "Product has been deleted successfully!",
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

export default useProductMutation;
