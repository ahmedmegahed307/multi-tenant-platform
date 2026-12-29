import { useQuery } from "@tanstack/react-query";

import useAuthStore from "../../store/AuthStore";
import { getJobCounts } from "../../services/jobService";

const useGetJobCounts = () => {
  const { user } = useAuthStore();

  return useQuery<any, Error>({
    queryKey: ["jobsCount", { companyId: user?.companyId }],
    queryFn: getJobCounts,
  });
};
export default useGetJobCounts;
