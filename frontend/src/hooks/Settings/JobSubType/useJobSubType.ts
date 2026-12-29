import { useQuery } from "@tanstack/react-query";
import useAuthStore from "../../../store/AuthStore";
import { getAllSubTypes } from "../../../services/jobSubTypeService";
import { IJobSubType } from "../../../interfaces/IJobSubType";

const useJobType = (enabled?: boolean) => {
  const { user } = useAuthStore();

  return useQuery<IJobSubType[], Error>({
    queryKey: [
      "jobSubtypeList",
      { isActive: true, companyId: user?.companyId },
    ],
    queryFn: getAllSubTypes,
    enabled: enabled ? enabled : true,
  });
};

export default useJobType;
