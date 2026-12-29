import { useMutation, useQueryClient } from "@tanstack/react-query";
import { IJobClosingDelay } from "../../../interfaces/IJobClosingDelay";
import {
  deleteJobClosingDelay,
  updateJobClosingDelay,
} from "../../../services/jobClosingDelayService";
import ResponseData from "../../../interfaces/IResponse";
import { useToast } from "@chakra-ui/react";

const useJobClosingDelayMutation = (
  onUpdateOrDelete: () => void,
  isUpdate: boolean,
) => {
  const queryClient = useQueryClient();
  const toast = useToast();

  return useMutation<ResponseData, Error, IJobClosingDelay | number>(
    async (
      jobClosingDelay: IJobClosingDelay | number,
    ): Promise<ResponseData> => {
      if (isUpdate) {
        const id = (jobClosingDelay as IJobClosingDelay).id;
        return await updateJobClosingDelay(id ?? 0, jobClosingDelay);
      } else {
        const id = jobClosingDelay as number;
        return await deleteJobClosingDelay(id);
      }
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: ["jobClosingDelayList"],
        });
        // handle success
        toast({
          title: "Success",
          description: isUpdate
            ? "Job Closing Delay has been updated successfully!"
            : "Job Closing Delay has been deleted successfully!",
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
    },
  );
};

export default useJobClosingDelayMutation;
