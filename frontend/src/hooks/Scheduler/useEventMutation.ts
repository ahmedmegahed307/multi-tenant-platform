import { useMutation, useQueryClient } from "@tanstack/react-query";
import Swal from "sweetalert2";
import { ISchedulerEventUpdate } from "../../interfaces/ISchedulerEventUpdate";
import { deleteEvent, updateEvent } from "../../services/schedulerService";
import useAuthStore from "../../store/AuthStore";
import ResponseData from "../../interfaces/IResponse";
import { useToast } from "@chakra-ui/react";

const useEventMutation = (onUpdateOrDelete: () => void, isUpdate: boolean) => {
  const { user } = useAuthStore();
  const queryClient = useQueryClient();
  const toast = useToast();

  return useMutation<ResponseData, Error, ISchedulerEventUpdate | number>(
    async (event: ISchedulerEventUpdate | number): Promise<ResponseData> => {
      if (isUpdate) {
        const id = (event as ISchedulerEventUpdate).id;
        return await updateEvent(id ?? 0, event);
      } else {
        const id = event as number;
        return await deleteEvent(id);
      }
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: ["scheduler", { companyId: user?.companyId }],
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

export default useEventMutation;
