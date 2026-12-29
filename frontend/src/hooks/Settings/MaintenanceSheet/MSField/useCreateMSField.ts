import { useMutation, useQueryClient } from "@tanstack/react-query";
import Swal from "sweetalert2";
import { useToast } from "@chakra-ui/react";
import { IMSField } from "../../../../interfaces/IMaintenanceSheet";
import { createMSField } from "../../../../services/msFieldService";
import ResponseData from "../../../../interfaces/IResponse";

const useCreateMSField = (OnClose: () => void) => {
  const toast = useToast();
  const queryClient = useQueryClient();

  return useMutation<ResponseData, Error, IMSField>(
    async (msField: IMSField): Promise<ResponseData> => {
      return await createMSField(msField);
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
          description: "Field has been added successfully!",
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

export default useCreateMSField;
