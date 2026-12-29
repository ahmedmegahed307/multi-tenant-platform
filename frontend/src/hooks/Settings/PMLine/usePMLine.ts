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
        companyId: user?.companyId,
      },
    ],
    queryFn: () => getPMLinesByContractId(contractId),
    enabled: contractId > 0 && !!user?.companyId,
  });
};

export const usePMLineById = (id: number) => {
  const { user } = useAuthStore();

  return useQuery<IPMLine, Error>({
    queryKey: [
      "pmLineById",
      {
        id,
        companyId: user?.companyId,
      },
    ],
    queryFn: () => getPMLineById(id),
    enabled: id > 0 && !!user?.companyId,
  });
};

export default usePMLine;
