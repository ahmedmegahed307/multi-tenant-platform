import { useMutation, useQueryClient } from "@tanstack/react-query";
import Swal from "sweetalert2";
import ResponseData from "../../../interfaces/IResponse";
import IAIReport from "../../../interfaces/IAIReport";
import { createAIReport } from "../../../services/aiReportService";
import { useToast } from "@chakra-ui/react";

const useCreateAIReport = (OnClose: () => void) => {
  const toast = useToast();
  const queryClient = useQueryClient();

  return useMutation<ResponseData, Error, IAIReport>(
    async (aiReport: IAIReport): Promise<ResponseData> => {
      return await createAIReport(aiReport);
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: ["aiReportList"],
        });
        toast({
          title: "Success",
          description:
            "Report has been created successfully!,Please wait for approval",
          status: "success",
          duration: 5000,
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

export default useCreateAIReport;
