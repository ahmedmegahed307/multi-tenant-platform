import { useMutation, useQueryClient } from "@tanstack/react-query";
import Swal from "sweetalert2";
import ResponseData from "../../../interfaces/IResponse";
import IAIReport from "../../../interfaces/IAIReport";
import {
  deleteAIReport,
  restoreAIReport,
  updateAIReport,
} from "../../../services/aiReportService";
import { useToast } from "@chakra-ui/react";

const useAIReportMutation = (
  onUpdateOrDelete: () => void,
  isUpdate: boolean,
  isRestore?: boolean
) => {
  const queryClient = useQueryClient();
  const toast = useToast();

  return useMutation<ResponseData, Error, IAIReport | number>(
    async (aiReport: IAIReport | number): Promise<ResponseData> => {
      if (isUpdate) {
        const id = (aiReport as IAIReport).id;
        return await updateAIReport(id ?? 0, aiReport);
      } else if (isRestore) {
        return await restoreAIReport(aiReport as number);
      } else {
        const id = aiReport as number;
        return await deleteAIReport(id);
      }
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: ["aiReportList"],
        });

        toast({
          title: "Success",
          description:
            isUpdate || isRestore
              ? "Report has been updated successfully!"
              : "Report has been deleted successfully!",
          status: "success",
          duration: 3000,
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

export default useAIReportMutation;
