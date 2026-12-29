import { useQuery } from "@tanstack/react-query";

import { IJob } from "../../interfaces/IJob";
import { getAllClientJobs, getAllJobs } from "../../services/jobService";

const useClientJobs = (jobStatusId?: number) => {
  const clientId = 12;
  return useQuery<IJob[], Error>({
    queryKey: ["clientJobs", { jobStatusId: jobStatusId, clientId: clientId }],
    queryFn: getAllClientJobs,
  });
};
export default useClientJobs;
