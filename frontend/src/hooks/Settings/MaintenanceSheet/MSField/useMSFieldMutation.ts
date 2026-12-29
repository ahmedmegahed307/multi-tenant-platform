import { useMutation, useQueryClient } from "@tanstack/react-query";
import Swal from "sweetalert2";

import { useToast } from "@chakra-ui/react";
import { IMSField } from "../../../../interfaces/IMaintenanceSheet";
import {
  deleteMSField,
  updateMSField,
} from "../../../../services/msFieldService";
import ResponseData from "../../../../interfaces/IResponse";

const useMSFieldMutation = (
  onUpdateOrDelete?: () => void,
  isUpdate?: boolean
) => {
  const toast = useToast();
  const queryClient = useQueryClient();

  return useMutation<ResponseData, Error, IMSField | number>(
    async (msField: IMSField | number): Promise<ResponseData> => {
      if (isUpdate) {
        const id = (msField as IMSField).id;
        return await updateMSField(id ?? 0, msField);
      } else {
        const id = msField as number;
        return await deleteMSField(id);
      }
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: ["maintenanceSheetList"],
        });
        queryClient.invalidateQueries({
          queryKey: ["msById"],
        });
        
        toast({
          title: "Success",
          description: isUpdate
            ? "Maintenance Sheet has been updated successfully!"
            : "Field Sheet has been deleted successfully!",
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

export default useMSFieldMutation;
