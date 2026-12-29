import { useMutation, useQueryClient } from "@tanstack/react-query";
import Swal from "sweetalert2";
import { IMaintenanceSheet } from "../../../interfaces/IMaintenanceSheet";
import {
  deleteMaintenanceSheet,
  restoreMaintenanceSheet,
  updateMaintenanceSheet,
} from "../../../services/maintenanceSheetService";
import { useToast } from "@chakra-ui/react";
import ResponseData from "../../../interfaces/IResponse";

const useMaintenanceSheetMutation = (
  onUpdateOrDelete?: () => void,
  isUpdate?: boolean,
  isRestore?: boolean
) => {
  const toast = useToast();
  const queryClient = useQueryClient();

  return useMutation<ResponseData, Error, IMaintenanceSheet | number>(
    async (
      maintenanceSheet: IMaintenanceSheet | number
    ): Promise<ResponseData> => {
      if (isUpdate) {
        const id = (maintenanceSheet as IMaintenanceSheet).id;
        return await updateMaintenanceSheet(id ?? 0, maintenanceSheet);
      } else if (isRestore) {
        return await restoreMaintenanceSheet(maintenanceSheet as number);
      } else {
        const id = maintenanceSheet as number;
        return await deleteMaintenanceSheet(id);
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
            : isRestore
            ? "Maintenance Sheet has been restored successfully!"
            : "Maintenance Sheet has been archived successfully!",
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

export default useMaintenanceSheetMutation;
