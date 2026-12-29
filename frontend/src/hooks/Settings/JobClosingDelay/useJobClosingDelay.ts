import { useQuery } from "@tanstack/react-query";
import useAuthStore from "../../../store/AuthStore";
import { IJobClosingDelay } from "../../../interfaces/IJobClosingDelay";
import { getAllJobClosingDelays } from "../../../services/jobClosingDelayService";

const useJobClosingDelay = (enabled?: boolean) => {
  const { user } = useAuthStore();

  return useQuery<IJobClosingDelay[], Error>({
    queryKey: [
      "jobClosingDelayList",
      { isActive: true, companyId: user?.companyId },
    ],
    queryFn: getAllJobClosingDelays,
    enabled: (enabled ?? true) && !!user?.companyId,
  });
};

export default useJobClosingDelay;
