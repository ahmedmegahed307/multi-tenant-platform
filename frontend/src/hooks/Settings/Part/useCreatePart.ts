import { useMutation, useQueryClient } from "@tanstack/react-query";
import Swal from "sweetalert2";
import { IJobPart } from "../../../interfaces/IJobPart";
import { createPart } from "../../../services/partService";
import { useToast } from "@chakra-ui/react";
import ResponseData from "../../../interfaces/IResponse";

const useCreatePart = (OnClose: () => void, jobId?: number) => {
  const toast = useToast();
  const queryClient = useQueryClient();

  return useMutation<ResponseData, Error, IJobPart>(
    async (part: IJobPart): Promise<ResponseData> => {
      return await createPart(part);
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: ["jobPart", { id: jobId }],
        });
        // handle success
        toast({
          title: "Success",
          description: "Part has been created successfully!",
          status: "success",
          duration: 1000,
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

export default useCreatePart;
