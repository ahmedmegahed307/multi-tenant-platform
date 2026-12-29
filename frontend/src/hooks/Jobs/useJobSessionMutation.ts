import { useMutation, useQueryClient } from "@tanstack/react-query";
import Swal from "sweetalert2";
import { IJobSession } from "../../interfaces/IJobSession";
import { deleteSession, updateSession } from "../../services/jobSessionService";
import ResponseData from "../../interfaces/IResponse";
import { useToast } from "@chakra-ui/react";

const useJobSessionMutation = (
  onUpdateOrDelete: () => void,
  isUpdate: boolean,
  jobId?: number,
) => {
  const queryClient = useQueryClient();
  const toast = useToast();

  return useMutation<ResponseData, Error, IJobSession | number>(
    async (session: IJobSession | number): Promise<ResponseData> => {
      if (isUpdate) {
        const id = (session as IJobSession).id;
        return await updateSession(id ?? 0, session);
      } else {
        const id = session as number;
        return await deleteSession(id);
      }
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: ["jobSessions", { id: jobId }],
        });
        queryClient.invalidateQueries({
          queryKey: ["workdocketDetails", { id: jobId }],
        });

        toast({
          title: "Success",
          description: isUpdate
            ? "Session has been updated successfully!"
            : "Session has been deleted successfully!",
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

export default useJobSessionMutation;
