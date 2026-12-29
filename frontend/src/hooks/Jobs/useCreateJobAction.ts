import { useMutation, useQueryClient } from "@tanstack/react-query";
import Swal from "sweetalert2";
import { IJobAction } from "../../interfaces/IJobAction";
import { createJobAction } from "../../services/JobActionSerivce";
import ResponseData from "../../interfaces/IResponse";
import { useToast } from "@chakra-ui/react";

const useCreateClient = (jobId: number) => {
  const queryClient = useQueryClient();
  const toast = useToast();

  return useMutation<ResponseData, Error, IJobAction>(
    async (jobAction: IJobAction): Promise<ResponseData> => {
      return await createJobAction(jobAction);
    },
    {
      onSuccess: (response) => {
        queryClient.invalidateQueries({
          queryKey: ["jobById ", jobId ?? 0],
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

export default useCreateClient;
