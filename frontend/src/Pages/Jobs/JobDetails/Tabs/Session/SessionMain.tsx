import useAuthStore from "../../../../../store/AuthStore";
import SessionList from "./SessionList";
import useGetJobSessions from "../../../../../hooks/Jobs/useGetJobSessions";
import IsLoading from "../../../../GeneralComponents/IsLoading";
import IsError from "../../../../GeneralComponents/IsError";
interface Props {
  jobId: number;
}
export const SessionMain = ({ jobId }: Props) => {
  const { data: jobSessions, isLoading, isError } = useGetJobSessions(jobId);
  const { user } = useAuthStore();

  if (isLoading) return <IsLoading />;
  if (isError) return <IsError />;
  return <SessionList sessionsList={jobSessions ?? []} />;
};
