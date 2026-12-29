import { useMutation, useQueryClient } from "@tanstack/react-query";
import Swal from "sweetalert2";
import { IProduct } from "../../../../interfaces/IProduct";
import { createProduct } from "../../../../services/mainProductService";
import ResponseData from "../../../../interfaces/IResponse";
import { useToast } from "@chakra-ui/react";

const useCreateProduct = (OnClose: () => void) => {
  const queryClient = useQueryClient();
  const toast = useToast();

  return useMutation<ResponseData, Error, IProduct>(
    async (Product: IProduct): Promise<ResponseData> => {
      return await createProduct(Product);
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: ["productList"],
        });
        // handle success
        toast({
          title: "Success",
          description: "Product has been Created successfully!",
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

export default useCreateProduct;
