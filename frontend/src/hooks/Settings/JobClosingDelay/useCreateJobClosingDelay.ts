import { useMutation, useQueryClient } from "@tanstack/react-query";
import { IJobClosingDelay } from "../../../interfaces/IJobClosingDelay";
import { createJobClosingDelay } from "../../../services/jobClosingDelayService";
import ResponseData from "../../../interfaces/IResponse";
import { useToast } from "@chakra-ui/react";

const useCreateJobClosingDelay = (OnClose: () => void) => {
  const queryClient = useQueryClient();
  const toast = useToast();

  return useMutation<ResponseData, Error, IJobClosingDelay>(
    async (jobClosingDelay: IJobClosingDelay): Promise<ResponseData> => {
      return await createJobClosingDelay(jobClosingDelay);
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: ["jobClosingDelayList"],
        });

        toast({
          title: "Success",
          description: "Job Closing Delay has been created successfully!",
          status: "success",
          duration: 5000,
          position: "top",
          isClosable: true,
        });
        OnClose();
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

export default useCreateJobClosingDelay;
