import { useQuery } from "@tanstack/react-query";
import useAuthStore from "../../store/AuthStore";
import { Scheduler } from "../../interfaces/IScheduler";
import { GetScheduler } from "../../services/schedulerService";

const useScheduler = () => {
  const { user } = useAuthStore();

  return useQuery<Scheduler[], Error>({
    queryKey: ["scheduler", { companyId: user?.companyId }],
    queryFn: GetScheduler,
  });
};

export default useScheduler;
