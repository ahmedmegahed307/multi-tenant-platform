import { useMutation, useQueryClient } from "@tanstack/react-query";

import { useToast } from "@chakra-ui/react";

import { reorderMSField } from "../../../../services/msFieldService";
import { IReorderMSField } from "../../../../interfaces/IMaintenanceSheet";
import ResponseData from "../../../../interfaces/IResponse";

const useReorderMSField = () => {
  const queryClient = useQueryClient();
  const toast = useToast();

  return useMutation<ResponseData, Error, IReorderMSField>(
    async (data) => {
      return await reorderMSField(data);
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: ["msById"],
        });

        queryClient.invalidateQueries({
          queryKey: ["maintenanceSheetList"],
        });
      },

      onError: (error: any) => {
        toast({
          title: "Unable to reorder field",
          description:
            error?.response?.data?.Message ||
            error?.message ||
            "Something went wrong.",
          status: "error",
          duration: 5000,
          position: "top",
          isClosable: true,
        });
      },
    },
  );
};

export default useReorderMSField;
