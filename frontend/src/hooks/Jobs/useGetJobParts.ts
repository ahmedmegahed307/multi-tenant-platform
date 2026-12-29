import { useQuery } from "@tanstack/react-query";
import { IJobIssue } from "../../interfaces/IJobIssue";
import { getIssuesByJobId } from "../../services/issueService";
import { IJobPart } from "../../interfaces/IJobPart";
import { getPartsByJobId } from "../../services/partService";

const useGetJobParts = (id: number) => {
  return useQuery<IJobPart[], Error>(["jobPart", { id }], () =>
    getPartsByJobId(id)
  );
};

export default useGetJobParts;
