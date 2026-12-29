import { useQuery } from "@tanstack/react-query";
import { IJobAction } from "../../interfaces/IJobAction";
import { getJobHistory } from "../../services/JobActionSerivce";

const useGetJobHistory = (id: number) => {
  return useQuery<IJobAction[], Error>(["jobHistory", { id }], () =>
    getJobHistory(id)
  );
};

export default useGetJobHistory;
