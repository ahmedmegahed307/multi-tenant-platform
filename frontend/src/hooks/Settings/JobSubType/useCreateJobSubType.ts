import { useMutation, useQueryClient } from "@tanstack/react-query";
import Swal from "sweetalert2";
import { IJobSubType } from "../../../interfaces/IJobSubType";
import { createSubType } from "../../../services/jobSubTypeService";
import ResponseData from "../../../interfaces/IResponse";
import { useToast } from "@chakra-ui/react";

const useCreateJobSubType = (OnClose: () => void) => {
  const queryClient = useQueryClient();
  const toast = useToast();

  return useMutation<ResponseData, Error, IJobSubType>(
    async (jobSubType: IJobSubType): Promise<ResponseData> => {
      return await createSubType(jobSubType);
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: ["jobSubtypeList"],
        });
        queryClient.invalidateQueries({
          queryKey: ["jobtypeList"],
        });
      
        toast({
          title: "Success",
          description: "Job SubType has been Created successfully!",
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

export default useCreateJobSubType;
