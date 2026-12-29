import { useMutation, useQueryClient } from "@tanstack/react-query";
import Swal from "sweetalert2";
import {
  deleteAddress,
  updateAddress,
} from "../../../../services/addressService";
import ResponseData from "../../../../interfaces/IResponse";
import IAddress from "../../../../interfaces/IAddress";
import { useToast } from "@chakra-ui/react";

const useAddressMutation = (
  onUpdateOrDelete: () => void,
  isUpdate: boolean
) => {
  const queryClient = useQueryClient();
  const toast = useToast();

  return useMutation<ResponseData, Error, IAddress | number>(
    async (Address: IAddress | number): Promise<ResponseData> => {
      if (isUpdate) {
        const id = (Address as IAddress).id;
        return await updateAddress(id ?? 0, Address);
      } else {
        const id = Address as number;
        return await deleteAddress(id);
      }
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
          description: isUpdate
              ? "Address has been updated successfully!"
              : "Address has been deleted successfully!",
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

export default useAddressMutation;
