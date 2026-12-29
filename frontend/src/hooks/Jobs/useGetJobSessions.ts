import { useQuery } from "@tanstack/react-query";
import { IJobSession } from "../../interfaces/IJobSession";
import { getSessionByJobId } from "../../services/jobSessionService";

const useGetJobSessions = (id: number) => {
  return useQuery<IJobSession[], Error>(["jobSessions", { id }], () =>
    getSessionByJobId(id)
  );
};

export default useGetJobSessions;
