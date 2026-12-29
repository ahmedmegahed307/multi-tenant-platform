import { useMutation, useQueryClient } from "@tanstack/react-query";
import Swal from "sweetalert2";
import { IJobIssue } from "../../../interfaces/IJobIssue";
import { createIssue } from "../../../services/issueService";
import ResponseData from "../../../interfaces/IResponse";
import { useToast } from "@chakra-ui/react";

const useCreateIssue = (OnClose?: () => void, jobId?: number) => {
  const queryClient = useQueryClient();
  const toast = useToast();

  return useMutation<ResponseData, Error, IJobIssue>(
    async (Issue: IJobIssue): Promise<ResponseData> => {
      return await createIssue(Issue);
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: ["jobIssue", { id: jobId }],
        });

        // Creating an issue can also create maintenance sheets.
        queryClient.invalidateQueries({
          queryKey: ["jobMS"],
        });

        queryClient.invalidateQueries({
          queryKey: ["jobMSById"],
        });

        // handle success
        toast({
          title: "Success",
          description: "Issue has been Created successfully!",
          status: "success",
          duration: 5000,
          position: "top",
          isClosable: true,
        });

        OnClose?.();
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

export default useCreateIssue;
