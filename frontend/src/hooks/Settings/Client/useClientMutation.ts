import { useMutation, useQueryClient } from "@tanstack/react-query";
import Swal from "sweetalert2";
import { IClient } from "../../../interfaces/IClient";

import { deleteClient, updateClient } from "../../../services/clientService";
import ResponseData from "../../../interfaces/IResponse";
import { useToast } from "@chakra-ui/react";

const useClientMutation = (onUpdateOrDelete: () => void, isUpdate: boolean) => {
  const queryClient = useQueryClient();
  const toast = useToast();

  return useMutation<ResponseData, Error, IClient | number>(
    async (Client: IClient | number): Promise<ResponseData> => {
      if (isUpdate) {
        const id = (Client as IClient).id;
        return await updateClient(id ?? 0, Client);
      } else {
        const id = Client as number;
        return await deleteClient(id);
      }
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: ["clientList"],
        });

        queryClient.invalidateQueries({
          queryKey: ["clientById"],
        });
        // handle success
        toast({
          title: "Success",
          description:
            isUpdate
              ? "Client has been updated successfully!"
              : "Client has been deleted successfully!",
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

export default useClientMutation;
