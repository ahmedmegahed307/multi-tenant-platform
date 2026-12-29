import { useQuery } from "@tanstack/react-query";
import { IJob } from "../../interfaces/IJob";
import { getLastFiveJobsForSiteId } from "../../services/jobService";

const useGetLastFiveJobsBySiteId = (siteId: number) => {
  return useQuery<IJob[], Error>(["lastFiveJobsBySiteId", { siteId }], () =>
    getLastFiveJobsForSiteId(siteId)
  );
};
export default useGetLastFiveJobsBySiteId;
