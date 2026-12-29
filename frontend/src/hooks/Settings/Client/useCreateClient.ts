import { useMutation, useQueryClient } from "@tanstack/react-query";
import Swal from "sweetalert2";
import { IClient } from "../../../interfaces/IClient";
import useAuthStore from "../../../store/AuthStore";
import { createClient } from "../../../services/clientService";
import ResponseData from "../../../interfaces/IResponse";
import { useToast } from "@chakra-ui/react";

const useCreateClient = (OnClose: () => void) => {
  const queryClient = useQueryClient();
  const toast = useToast();

  return useMutation<ResponseData, Error, IClient>(
    async (Client: IClient): Promise<ResponseData> => {
      return await createClient(Client);
    },
    {
      onSuccess: (response) => {
        queryClient.invalidateQueries({
          queryKey: ["clientList"],
        });
        queryClient.invalidateQueries({
          queryKey: ["jobCreationData"],
        });
        OnClose();
        toast({
          title: "Success",
          description: "Client has been Created successfully!",
          status: "success",
          duration: 5000,
          position: "top",
          isClosable: true,
        });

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

export default useCreateClient;
