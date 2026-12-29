import { useMutation, useQueryClient } from "@tanstack/react-query";
import Swal from "sweetalert2";
import { INotification } from "../../interfaces/INotification";
import { createNotification } from "../../services/notificationService";
import ResponseData from "../../interfaces/IResponse";
import { useToast } from "@chakra-ui/react";

const useCreateNotification = () => {
  const queryClient = useQueryClient();
  const toast = useToast();

  return useMutation<ResponseData, Error, INotification>(
    async (notification: INotification): Promise<ResponseData> => {
      return await createNotification(notification);
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: ["notificationList"],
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

export default useCreateNotification;
