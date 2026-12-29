import { useQuery } from "@tanstack/react-query";
import { IJob } from "../../interfaces/IJob";
import { getServiceReportDetails } from "../../services/jobService";

const useGetServiceReportDetails = (id: number) => {
  return useQuery<IJob, Error>(["serviceReportDetails", { id }], () =>
    getServiceReportDetails(id)
  );
};

export default useGetServiceReportDetails;
