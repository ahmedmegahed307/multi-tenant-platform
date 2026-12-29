import { useQuery } from "@tanstack/react-query";
import { IJob } from "../../interfaces/IJob";
import { getWorkDocketDetails } from "../../services/jobService";

const useGetWorkDocketDetails = (id: number) => {
  return useQuery<IJob, Error>(["workdocketDetails", { id }], () =>
    getWorkDocketDetails(id),
  );
};

export default useGetWorkDocketDetails;
