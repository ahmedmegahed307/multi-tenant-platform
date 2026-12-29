import { useMutation } from "@tanstack/react-query";
import Swal from "sweetalert2";
import { jobPerformanceReport } from "../../services/AIService";
import { useNavigate } from "react-router-dom";
import { useDynamicReportStore } from "../../store/DynamicReportSore";
import { useToast } from "@chakra-ui/react";

const useJobPerformanceReport = () => {
  const navigate = useNavigate();
  const dynamicReportStore = useDynamicReportStore();
  const toast = useToast();

  return useMutation<any, Error, number>(
    async (companyId: number): Promise<any> => {
      const response = await jobPerformanceReport(companyId);
      return response;
    },
    {
      onSuccess: async (responseFromBackend) => {
        dynamicReportStore.setReportResult(responseFromBackend);
        navigate("/reports/dynamic");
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

export default useJobPerformanceReport;
