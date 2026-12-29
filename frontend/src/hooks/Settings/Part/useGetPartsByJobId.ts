import { useQuery } from "@tanstack/react-query";
import { IJobPart } from "../../../interfaces/IJobPart";
import { getPartsByJobId } from "../../../services/partService";

const useGetPartsByJobId = (jobId: number) => {
  return useQuery<IJobPart[], Error>(["jobPart", { jobId }], () =>
    getPartsByJobId(jobId)
  );
};

export default useGetPartsByJobId;
