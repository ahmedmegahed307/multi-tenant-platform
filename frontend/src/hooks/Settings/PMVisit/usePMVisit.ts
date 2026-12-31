import { useQuery } from "@tanstack/react-query";
import useAuthStore from "../../../store/AuthStore";
import { IPMVisit } from "../../../interfaces/IPMVisit";
import {
  getPMVisitsByLineId,
  getPMVisitById,
} from "../../../services/pmVisitService";

const usePMVisit = (pmLineId: number) => {
  const { user } = useAuthStore();

  return useQuery<IPMVisit[], Error>({
    queryKey: [
      "pmVisitList",
      {
        pmLineId,
        tenantId: user?.tenantId,
      },
    ],
    queryFn: () => getPMVisitsByLineId(pmLineId),
    enabled: pmLineId > 0 && !!user?.tenantId,
  });
};

export const usePMVisitById = (id: number) => {
  const { user } = useAuthStore();

  return useQuery<IPMVisit, Error>({
    queryKey: [
      "pmVisitById",
      {
        id,
        tenantId: user?.tenantId,
      },
    ],
    queryFn: () => getPMVisitById(id),
    enabled: id > 0 && !!user?.tenantId,
  });
};

export default usePMVisit;
