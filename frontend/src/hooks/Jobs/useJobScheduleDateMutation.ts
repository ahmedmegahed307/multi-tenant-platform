import { useMutation, useQueryClient } from "@tanstack/react-query";
import Swal from "sweetalert2";
import {
  updateJobScheduleDate,
  updateJobStatus,
} from "../../services/jobService";
import useAuthStore from "../../store/AuthStore";
import ResponseData from "../../interfaces/IResponse";
import { useToast } from "@chakra-ui/react";

const useJobScheduleDateMutation = () => {
  const { user } = useAuthStore();
  const queryClient = useQueryClient();
  const toast = useToast();

  return useMutation<ResponseData, Error, any>(
    async (job: any): Promise<ResponseData> => {
      const id = (job as any).id;
      return await updateJobScheduleDate(id, job);
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: ["jobById"],
        });
        queryClient.invalidateQueries({
          queryKey: ["scheduler", { companyId: user?.companyId }],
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

export default useJobScheduleDateMutation;
