import { useMutation, useQueryClient } from "@tanstack/react-query";
import Swal from "sweetalert2";
import { createJob } from "../../services/jobService";
import { IJob } from "../../interfaces/IJob";
import { useNavigate } from "react-router-dom";
import ResponseData from "../../interfaces/IResponse";
import { useToast } from "@chakra-ui/react";

const useCreatePendingJob = () => {
  const queryClient = useQueryClient();
  const toast = useToast();

  const navigate = useNavigate();

  return useMutation<ResponseData, Error, IJob>(
    async (job: IJob): Promise<ResponseData> => {
      return await createJob(job);
    },
    {
      onSuccess: (responseData) => {
        toast({
          title: "Success",
          description:
            "Your request has been sent. Here is your call number: ${responseData.data.id}",
          status: "success",
          duration: 5000,
          position: "top",
          isClosable: true,
        });

        setTimeout(() => {
          navigate("/clientPortal/jobs/pending");
        }, 2000);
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

export default useCreatePendingJob;
