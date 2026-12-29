import { useQuery } from "@tanstack/react-query";
import { IJob } from "../../interfaces/IJob";
import { getJobDetails } from "../../services/jobService";

const useGetJobDetails = (id: number) => {
  return useQuery<IJob, Error>(["jobDetails", { id }], () => getJobDetails(id));
};

export default useGetJobDetails;
