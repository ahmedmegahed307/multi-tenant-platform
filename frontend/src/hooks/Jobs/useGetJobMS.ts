import { useQuery } from "@tanstack/react-query";
import { IJobAction } from "../../interfaces/IJobAction";
import { IJobMSs } from "../../interfaces/IJob";
import { getJobMSById, getJobMSByJobId } from "../../services/jobMSService";

export const useGetJobMS = (id: number) => {
  return useQuery<IJobMSs[], Error>(["jobMS", { id }], () =>
    getJobMSByJobId(id)
  );
};
export const useGetJobMSById = (id: number) => {
  return useQuery<IJobMSs, Error>(["jobMSById", { id }], () =>
    getJobMSById(id)
  );
};
