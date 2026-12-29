import { useMutation, useQueryClient } from "@tanstack/react-query";
import Swal from "sweetalert2";
import { IJobPart } from "../../../interfaces/IJobPart";
import { deletePart, updatePart } from "../../../services/partService";
import { useToast } from "@chakra-ui/react";
import ResponseData from "../../../interfaces/IResponse";

const usePartMutation = (
  onUpdateOrDelete: () => void,
  isUpdate: boolean,
  jobId?: number
) => {
  const queryClient = useQueryClient();
  const toast = useToast();

  return useMutation<ResponseData, Error, IJobPart | number>(
    async (part: IJobPart | number): Promise<ResponseData> => {
      if (isUpdate) {
        const id = (part as IJobPart).id;
        return await updatePart(id ?? 0, part);
      } else {
        const id = part as number;
        return await deletePart(id);
      }
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: ["jobPart", { id: jobId }],
        });

        toast({
          title: "Success",
          description: isUpdate
            ? "Part has been updated successfully!"
            : "Part has been deleted successfully!",
          status: "success",
          duration: 1000,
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

export default usePartMutation;
