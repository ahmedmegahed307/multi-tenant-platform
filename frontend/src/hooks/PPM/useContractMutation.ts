import { useMutation, useQueryClient } from "@tanstack/react-query";
import Swal from "sweetalert2";
import { IContract } from "../../interfaces/IContract";
import { deleteContract, updateContract } from "../../services/PPMService";
import ResponseData from "../../interfaces/IResponse";
import { useToast } from "@chakra-ui/react";

const useContractMutation = (
  onUpdateOrDelete: () => void,
  isUpdate: boolean
) => {
  const queryClient = useQueryClient();
  const toast = useToast();

  return useMutation<ResponseData, Error, IContract | number>(
    async (contract: IContract | number): Promise<ResponseData> => {
      if (isUpdate) {
        const id = (contract as IContract).id;
        return await updateContract(id ?? 0, contract);
      } else {
        const id = contract as number;
        return await deleteContract(id);
      }
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: ["contractList"],
        });
        queryClient.invalidateQueries({
          queryKey: ["contractById"],
        });

        // handle success
        toast({
          title: "Success",
          description:
            isUpdate
              ? "Contract has been updated successfully!"
              : "Contract has been deleted successfully!",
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

export default useContractMutation;
