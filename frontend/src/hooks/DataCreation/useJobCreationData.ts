import { useQuery } from "@tanstack/react-query";
import useAuthStore from "../../store/AuthStore";
import { GetJobCreationData } from "../../services/generalDataService";

const useJobCreationData = () => {
  const { user } = useAuthStore();

  return useQuery<any[], Error>({
    queryKey: ["jobCreationData", { companyId: user?.companyId }],
    queryFn: GetJobCreationData,
  });
};
export default useJobCreationData;
