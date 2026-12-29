import { useMutation, useQueryClient } from "@tanstack/react-query";
import Swal from "sweetalert2";
import useAuthStore from "../../store/AuthStore";
import { ISchedulerEventCreate } from "../../interfaces/ISchedulerEventCreate";
import { createEvent } from "../../services/schedulerService";
import ResponseData from "../../interfaces/IResponse";
import { useToast } from "@chakra-ui/react";

const useCreateEvent = () => {
  const queryClient = useQueryClient();
  const { user } = useAuthStore();
  const toast = useToast();

  return useMutation<ResponseData, Error, ISchedulerEventCreate>(
    async (event: ISchedulerEventCreate): Promise<ResponseData> => {
      return await createEvent(event);
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: ["scheduler", { companyId: user?.companyId }],
        });

        toast({
          title: "Success",
          description:
            "Event has been Created successfully!",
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

export default useCreateEvent;
