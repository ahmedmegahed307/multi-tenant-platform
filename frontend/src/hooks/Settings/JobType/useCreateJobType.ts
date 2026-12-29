import { useMutation, useQueryClient } from "@tanstack/react-query";
import Swal from "sweetalert2";
import { IJobType } from "../../../interfaces/IJobType";
import { createJobType } from "../../../services/jobTypeService";
import ResponseData from "../../../interfaces/IResponse";
import { useToast } from "@chakra-ui/react";

const useCreateJobType = (OnClose: () => void) => {
  const queryClient = useQueryClient();
  const toast = useToast();

  return useMutation<ResponseData, Error, IJobType>(
    async (jobtype: IJobType): Promise<ResponseData> => {
      return await createJobType(jobtype);
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: ["jobtypeList"],
        });
      
        toast({
          title: "Success",
          description: "JobType has been Created successfully!",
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
    }
  );
};

export default useCreateJobType;
