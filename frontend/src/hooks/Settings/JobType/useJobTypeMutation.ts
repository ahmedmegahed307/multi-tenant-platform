import { useMutation, useQueryClient } from "@tanstack/react-query";
import Swal from "sweetalert2";
import { IJobType } from "../../../interfaces/IJobType";
import { deleteJobType, updateJobType } from "../../../services/jobTypeService";
import ResponseData from "../../../interfaces/IResponse";
import { useToast } from "@chakra-ui/react";

const useJobTypeMutation = (
  onUpdateOrDelete: () => void,
  isUpdate: boolean
) => {
  const queryClient = useQueryClient();
  const toast = useToast();

  return useMutation<ResponseData, Error, IJobType | number>(
    async (jobType: IJobType | number): Promise<ResponseData> => {
      if (isUpdate) {
        const id = (jobType as IJobType).id;
        return await updateJobType(id ?? 0, jobType);
      } else {
        const id = jobType as number;
        return await deleteJobType(id);
      }
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: ["jobtypeList"],
        });
        // handle success
        toast({
          title: "Success",
          description: isUpdate
              ? "JobType has been updated successfully!"
              : "JobType has been deleted successfully!",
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

export default useJobTypeMutation;
