import { useMutation, useQueryClient } from "@tanstack/react-query";
import Swal from "sweetalert2";
import { IJobIssue } from "../../../interfaces/IJobIssue";
import { deleteIssue, updateIssue } from "../../../services/issueService";
import ResponseData from "../../../interfaces/IResponse";
import { useToast } from "@chakra-ui/react";

const useIssueMutation = (
  onUpdateOrDelete: () => void,
  isUpdate: boolean,
  jobId?: number,
) => {
  const queryClient = useQueryClient();
  const toast = useToast();

  return useMutation<ResponseData, Error, IJobIssue | number>(
    async (Issue: IJobIssue | number): Promise<ResponseData> => {
      if (isUpdate) {
        const id = (Issue as IJobIssue).id;
        return await updateIssue(id ?? 0, Issue);
      } else {
        const id = Issue as number;
        return await deleteIssue(id);
      }
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: ["jobIssue", { id: jobId }],
        });

        // Updating or deleting an issue may affect maintenance sheets.
        queryClient.invalidateQueries({
          queryKey: ["jobMS"],
        });

        queryClient.invalidateQueries({
          queryKey: ["jobMSById"],
        });

        toast({
          title: "Success",
          description: isUpdate
            ? "Issue has been updated successfully!"
            : "Issue has been deleted successfully!",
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

export default useIssueMutation;
