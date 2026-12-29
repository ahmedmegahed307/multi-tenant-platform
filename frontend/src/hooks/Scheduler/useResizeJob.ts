import { useMutation, useQueryClient } from "@tanstack/react-query";

import useAuthStore from "../../store/AuthStore";
import ResponseData from "../../interfaces/IResponse";
import { useToast } from "@chakra-ui/react";
import { resizeJobEvent } from "../../services/schedulerService";

const useResizeJob = () => {
  const { user } = useAuthStore();
  const queryClient = useQueryClient();
  const toast = useToast();

  return useMutation<
    ResponseData,
    Error,
    { jobId: number; estimatedDuration: number }
  >(
    async ({ jobId, estimatedDuration }): Promise<ResponseData> => {
      return await resizeJobEvent(jobId, estimatedDuration);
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
    },
  );
};

export default useResizeJob;
