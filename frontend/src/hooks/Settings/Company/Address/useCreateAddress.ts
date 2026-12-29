import { useMutation, useQueryClient } from "@tanstack/react-query";
import Swal from "sweetalert2";
import { createAddress } from "../../../../services/addressService";
import ResponseData from "../../../../interfaces/IResponse";
import IAddress from "../../../../interfaces/IAddress";
import { useToast } from "@chakra-ui/react";

const useCreateAddress = (OnClose: () => void) => {
  const queryClient = useQueryClient();
  const toast = useToast();

  return useMutation<ResponseData, Error, IAddress>(
    async (address: IAddress): Promise<ResponseData> => {
      return await createAddress(address);
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: ["addressList"],
        });
        queryClient.invalidateQueries({
          queryKey: ["companyById"],
        });
      
        toast({
          title: "Success",
          description: "Address has been Created successfully!",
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

export default useCreateAddress;
