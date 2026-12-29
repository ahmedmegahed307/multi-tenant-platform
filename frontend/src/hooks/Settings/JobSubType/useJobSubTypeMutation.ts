import { useMutation, useQueryClient } from "@tanstack/react-query";
import Swal from "sweetalert2";

import { IJobSubType } from "../../../interfaces/IJobSubType";
import {
  deleteSubType,
  updateSubType,
} from "../../../services/jobSubTypeService";
import ResponseData from "../../../interfaces/IResponse";
import { useToast } from "@chakra-ui/react";

const useJobSubTypeMutation = (
  onUpdateOrDelete: () => void,
  isUpdate: boolean
) => {
  const queryClient = useQueryClient();
  const toast = useToast();

  return useMutation<ResponseData, Error, IJobSubType | number>(
    async (jobSubType: IJobSubType | number): Promise<ResponseData> => {
      if (isUpdate) {
        const id = (jobSubType as IJobSubType).id;
        return await updateSubType(id ?? 0, jobSubType);
      } else {
        const id = jobSubType as number;
        return await deleteSubType(id);
      }
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: ["jobSubtypeList"],
        });
        // handle success
        toast({
          title: "Success",
          description: isUpdate
            
              ? "JobSubType has been updated successfully!"
              : "JobSubType has been deleted successfully!",  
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

export default useJobSubTypeMutation;
