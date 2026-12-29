import { useMutation, useQueryClient } from "@tanstack/react-query";
import Swal from "sweetalert2";
import { IMaintenanceSheet } from "../../../interfaces/IMaintenanceSheet";
import { createMaintenanceSheet } from "../../../services/maintenanceSheetService";
import { useToast } from "@chakra-ui/react";
import ResponseData from "../../../interfaces/IResponse";

const useCreateMaintenanceSheet = (OnClose: () => void) => {
  const toast = useToast();
  const queryClient = useQueryClient();

  return useMutation<ResponseData, Error, IMaintenanceSheet>(
    async (maintenanceSheet: IMaintenanceSheet): Promise<ResponseData> => {
      return await createMaintenanceSheet(maintenanceSheet);
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: ["maintenanceSheetList"],
        });
        toast({
          title: "Success",
          description: "Maintenance Sheet has been created successfully!",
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

export default useCreateMaintenanceSheet;
