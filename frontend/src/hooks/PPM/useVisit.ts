import { useQuery } from "@tanstack/react-query";

import useAuthStore from "../../store/AuthStore";
import { getVisitList } from "../../services/PPMService";
import { IVisit } from "../../interfaces/IVisit";

const useVisit = (isActive: boolean) => {
  const { user } = useAuthStore();

  return useQuery<IVisit[], Error>({
    queryKey: ["visitList", { isActive: isActive, companyId: user?.companyId }],
    queryFn: getVisitList,
  });
};

export default useVisit;
