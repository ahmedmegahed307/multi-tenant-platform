import { useQuery } from "@tanstack/react-query";
import useAuthStore from "../../../store/AuthStore";
import IAIReport from "../../../interfaces/IAIReport";
import { getAllAIReports } from "../../../services/aiReportService";

const useAIReport = (isActive: boolean) => {
  const { user } = useAuthStore();

  return useQuery<IAIReport[], Error>({
    queryKey: [
      "aiReportList",
      { isActive: isActive, companyId: user?.companyId },
    ],
    queryFn: getAllAIReports,
  });
};

export default useAIReport;
