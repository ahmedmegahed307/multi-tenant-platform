import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useToast } from "@chakra-ui/react";
import { IClientContract } from "../../../interfaces/IClientContract";
import ResponseData from "../../../interfaces/IResponse";
import {
  createClientContract,
  updateClientContract,
  deleteClientContract,
  updateClientContractStatus,
} from "../../../services/clientContractService";

type ClientContractAction =
  | {
      type: "create";
      data: IClientContract;
    }
  | {
      type: "update";
      id: number;
      data: IClientContract;
    }
  | {
      type: "delete";
      id: number;
    }
  | {
      type: "status";
      id: number;
      isActive: boolean;
    };

const useClientContractMutation = (onSuccess?: () => void) => {
  const queryClient = useQueryClient();
  const toast = useToast();

  return useMutation<ResponseData, Error, ClientContractAction>(
    async (action) => {
      switch (action.type) {
        case "create":
          return await createClientContract(action.data);

        case "update":
          return await updateClientContract(action.id, action.data);

        case "delete":
          return await deleteClientContract(action.id);

        case "status":
          return await updateClientContractStatus(action.id, action.isActive);
      }
    },
    {
      onSuccess: (_, action) => {
        queryClient.invalidateQueries({
          queryKey: ["clientContractList"],
        });

        queryClient.invalidateQueries({
          queryKey: ["clientContractById"],
        });

        queryClient.invalidateQueries({
          queryKey: ["pmLineList"],
        });

        queryClient.invalidateQueries({
          queryKey: ["pmLineById"],
        });

        queryClient.invalidateQueries({
          queryKey: ["pmVisitList"],
        });

        queryClient.invalidateQueries({
          queryKey: ["pmVisitById"],
        });

        let message = "";

        switch (action.type) {
          case "create":
            message = "Client Contract has been created successfully!";
            break;

          case "update":
            message = "Client Contract has been updated successfully!";
            break;

          case "delete":
            message = "Client Contract has been deleted successfully!";
            break;

          case "status":
            message = action.isActive
              ? "Client Contract has been activated successfully!"
              : "Client Contract has been deactivated successfully!";
            break;
        }

        toast({
          title: "Success",
          description: message,
          status: "success",
          duration: 5000,
          position: "top",
          isClosable: true,
        });

        onSuccess?.();
      },

      onError: (error: any) => {
        toast({
          title: "Error",
          description:
            error?.response?.data?.Message ||
            error?.response?.data?.message ||
            error.message,
          status: "error",
          duration: 10000,
          position: "top",
          isClosable: true,
        });
      },
    },
  );
};

export default useClientContractMutation;
