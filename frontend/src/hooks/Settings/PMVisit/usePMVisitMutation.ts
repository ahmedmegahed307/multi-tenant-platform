import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useToast } from "@chakra-ui/react";
import { IPMVisit } from "../../../interfaces/IPMVisit";
import ResponseData from "../../../interfaces/IResponse";
import {
  updatePMVisit,
  recalculatePMVisits,
} from "../../../services/pmVisitService";

type PMVisitAction =
  | {
      type: "update";
      id: number;
      data: IPMVisit;
    }
  | {
      type: "recalculate";
      pmLineId: number;
      throughDate?: string;
    };

const usePMVisitMutation = (onSuccess?: () => void) => {
  const queryClient = useQueryClient();
  const toast = useToast();

  return useMutation<ResponseData, Error, PMVisitAction>(
    async (action) => {
      if (action.type === "update") {
        return await updatePMVisit(action.id, action.data);
      }

      return await recalculatePMVisits(action.pmLineId, action.throughDate);
    },
    {
      onSuccess: (_, action) => {
        queryClient.invalidateQueries({
          queryKey: ["pmVisitList"],
        });

        queryClient.invalidateQueries({
          queryKey: ["pmVisitById"],
        });

        toast({
          title: "Success",
          description:
            action.type === "update"
              ? "PM Visit has been updated successfully!"
              : "Planned visits have been recalculated successfully!",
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

export default usePMVisitMutation;
