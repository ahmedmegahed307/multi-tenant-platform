import { useQuery } from "@tanstack/react-query";
import { JobQueryFormData } from "../../Pages/Reports/JobQuery/JobQuery";
import { GetJobQueryData } from "../../services/reportService";
import { IJob } from "../../interfaces/IJob";

const useGetJobQueryData = (jobQueryFormData: JobQueryFormData) => {
  return useQuery<IJob[], Error>(["jobQueryData", { jobQueryFormData }], () =>
    GetJobQueryData(jobQueryFormData)
  );
};

export default useGetJobQueryData;
