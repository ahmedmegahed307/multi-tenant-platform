import { useQuery } from "@tanstack/react-query";
import { ISLABreach } from "../../../../interfaces/ISLA";
import { getSLABreachMonitor } from "../../../../services/jobService";
import useAuthStore from "../../../../store/AuthStore";

const useSLABreachMonitor = (take: number = 10) => {
  const { user } = useAuthStore();
  const companyId = user?.companyId;

  return useQuery<ISLABreach[]>({
    queryKey: ["sla-breach-monitor", companyId, take],
    queryFn: () => getSLABreachMonitor(take),
    enabled: !!companyId,
    refetchInterval: 60000,
    staleTime: 15000,
  });
};

export default useSLABreachMonitor;
