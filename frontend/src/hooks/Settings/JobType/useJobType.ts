import { useQuery } from "@tanstack/react-query";
import useAuthStore from "../../../store/AuthStore";
import { IJobType } from "../../../interfaces/IJobType";
import { getAllJobTypes } from "../../../services/jobTypeService";

const useJobType = (enabled?: boolean) => {
  const { user } = useAuthStore();

  return useQuery<IJobType[], Error>({
    queryKey: ["jobtypeList", { isActive: true, companyId: user?.companyId }],
    queryFn: getAllJobTypes,
    enabled: enabled ? enabled : true,
  });
};

export default useJobType;
