import { useQuery } from "@tanstack/react-query";
import { IJobIssue } from "../../interfaces/IJobIssue";
import { getIssuesByJobId } from "../../services/issueService";

const useGetJobIssues = (id: number) => {
  return useQuery<IJobIssue[], Error>(["jobIssue", { id }], () =>
    getIssuesByJobId(id)
  );
};

export default useGetJobIssues;
