import { useQuery } from "@tanstack/react-query";
import useAuthStore from "../../../store/AuthStore";
import { IPMLine } from "../../../interfaces/IPMLine";
import {
  getPMLinesByContractId,
  getPMLineById,
} from "../../../services/pmLineService";

const usePMLine = (contractId: number) => {
  const { user } = useAuthStore();

  return useQuery<IPMLine[], Error>({
    queryKey: [
      "pmLineList",
      {
        contractId,
        tenantId: user?.tenantId,
      },
    ],
    queryFn: () => getPMLinesByContractId(contractId),
    enabled: contractId > 0 && !!user?.tenantId,
  });
};

export const usePMLineById = (id: number) => {
  const { user } = useAuthStore();

  return useQuery<IPMLine, Error>({
    queryKey: [
      "pmLineById",
      {
        id,
        tenantId: user?.tenantId,
      },
    ],
    queryFn: () => getPMLineById(id),
    enabled: id > 0 && !!user?.tenantId,
  });
};

export default usePMLine;
