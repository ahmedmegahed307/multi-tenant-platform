import { useMutation, useQueryClient } from "@tanstack/react-query";
import Swal from "sweetalert2";
import { IJob } from "../../interfaces/IJob";
import { deleteJob, updateJob } from "../../services/jobService";
import useAuthStore from "../../store/AuthStore";
import ResponseData from "../../interfaces/IResponse";
import { useToast } from "@chakra-ui/react";

const useJobMutation = (onUpdateOrDelete: () => void, isUpdate: boolean) => {
  const { user } = useAuthStore();
  const queryClient = useQueryClient();
  const toast = useToast();

  return useMutation<ResponseData, Error, IJob | number>(
    async (job: IJob | number): Promise<ResponseData> => {
      if (isUpdate) {
        const id = (job as IJob).id;
        return await updateJob(id ?? 0, job);
      } else {
        const id = job as number;
        return await deleteJob(id);
      }
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: ["jobById"],
        });
        queryClient.invalidateQueries({
          queryKey: ["jobDetails"],
        });
        queryClient.invalidateQueries({
          queryKey: ["scheduler", { companyId: user?.companyId }],
        });
        // handle success
        toast({
          title: "Success",
          description:
            isUpdate
              ? "Job has been updated successfully!"
              : "Job has been Deactivated successfully!",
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
    }
  );
};

export default useJobMutation;
