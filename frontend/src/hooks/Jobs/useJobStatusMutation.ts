import { useMutation, useQueryClient } from "@tanstack/react-query";
import Swal from "sweetalert2";
import {
  deleteJob,
  updateJob,
  updateJobStatus,
} from "../../services/jobService";
import { IJobStatusUpdateData } from "../../interfaces/IJobStatusUpdateData";
import ResponseData from "../../interfaces/IResponse";
import { useToast } from "@chakra-ui/react";

const useJobStatusMutation = () => {
  const toast = useToast();
  const queryClient = useQueryClient();

  return useMutation<ResponseData, Error, IJobStatusUpdateData>(
    async (jobStatus: IJobStatusUpdateData): Promise<ResponseData> => {
      const jobId = (jobStatus as IJobStatusUpdateData).jobId;
      return await updateJobStatus(jobId, jobStatus);
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: ["jobDetails"],
        });
        queryClient.invalidateQueries({
          queryKey: ["jobIssue"],
        });
        queryClient.invalidateQueries({
          queryKey: ["jobSessions"],
        });
        queryClient.invalidateQueries({
          queryKey: ["jobHistory"],
        });

        toast({
          title: "Success",
          description: "Job Status has been updated successfully!",
          status: "success",
          duration: 2000,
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

export default useJobStatusMutation;
