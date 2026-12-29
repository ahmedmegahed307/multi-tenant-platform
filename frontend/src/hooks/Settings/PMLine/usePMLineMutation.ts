import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useToast } from "@chakra-ui/react";
import { IPMLine } from "../../../interfaces/IPMLine";
import ResponseData from "../../../interfaces/IResponse";
import { createPMLine, updatePMLine } from "../../../services/pmLineService";

type PMLineAction =
  | {
      type: "create";
      data: IPMLine;
    }
  | {
      type: "update";
      id: number;
      data: IPMLine;
    };

const usePMLineMutation = (onSuccess?: () => void) => {
  const queryClient = useQueryClient();
  const toast = useToast();

  return useMutation<ResponseData, Error, PMLineAction>(
    async (action) => {
      if (action.type === "create") {
        return await createPMLine(action.data);
      }

      return await updatePMLine(action.id, action.data);
    },
    {
      onSuccess: (_, action) => {
        queryClient.invalidateQueries({
          queryKey: ["pmLineList"],
        });

        queryClient.invalidateQueries({
          queryKey: ["pmLineById"],
        });

        queryClient.invalidateQueries({
          queryKey: ["pmVisitList"],
        });

        queryClient.invalidateQueries({
          queryKey: ["pmVisitById"],
        });

        toast({
          title: "Success",
          description:
            action.type === "create"
              ? "PM Line has been created successfully!"
              : "PM Line has been updated successfully!",
          status: "success",
          duration: 5000,
          position: "top",
          isClosable: true,
        });

        onSuccess?.();
      },

      onError: (error: any) => {
        toast({
          title: "Error",
          description:
            error?.response?.data?.Message ||
            error?.response?.data?.message ||
            error.message,
          status: "error",
          duration: 10000,
          position: "top",
          isClosable: true,
        });
      },
    },
  );
};

export default usePMLineMutation;
