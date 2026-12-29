import { useMutation, useQueryClient } from "@tanstack/react-query";
import Swal from "sweetalert2";
import { IJobSession } from "../../interfaces/IJobSession";
import { createSession } from "../../services/jobSessionService";
import ResponseData from "../../interfaces/IResponse";
import { useToast } from "@chakra-ui/react";

const useCreateJobSession = (OnClose: () => void, jobId?: number) => {
  const queryClient = useQueryClient();
  const toast = useToast();

  return useMutation<ResponseData, Error, IJobSession>(
    async (session: IJobSession): Promise<ResponseData> => {
      return await createSession(session);
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: ["jobDetails", { id: jobId }],
        });
        toast({
          title: "Success",
          description:
            "Session has been Created successfully!",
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

export default useCreateJobSession;
