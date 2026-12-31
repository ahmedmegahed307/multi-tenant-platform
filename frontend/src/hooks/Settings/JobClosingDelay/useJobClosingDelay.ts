import { useQuery } from "@tanstack/react-query";
import useAuthStore from "../../../store/AuthStore";
import { IJobClosingDelay } from "../../../interfaces/IJobClosingDelay";
import { getAllJobClosingDelays } from "../../../services/jobClosingDelayService";

const useJobClosingDelay = (enabled?: boolean) => {
  const { user } = useAuthStore();

  return useQuery<IJobClosingDelay[], Error>({
    queryKey: [
      "jobClosingDelayList",
      { isActive: true, tenantId: user?.tenantId },
    ],
    queryFn: getAllJobClosingDelays,
    enabled: (enabled ?? true) && !!user?.tenantId,
  });
};

export default useJobClosingDelay;
