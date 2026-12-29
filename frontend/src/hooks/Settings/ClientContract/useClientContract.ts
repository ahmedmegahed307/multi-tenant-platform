import { useQuery } from "@tanstack/react-query";
import useAuthStore from "../../../store/AuthStore";
import { IClientContract } from "../../../interfaces/IClientContract";
import {
  getAllClientContracts,
  getClientContractById,
} from "../../../services/clientContractService";

const useClientContract = (clientId?: number, isActive?: boolean) => {
  const { user } = useAuthStore();

  return useQuery<IClientContract[], Error>({
    queryKey: [
      "clientContractList",
      {
        companyId: user?.companyId,
        clientId,
        isActive,
      },
    ],
    queryFn: () => getAllClientContracts(clientId, isActive),
    enabled: !!user?.companyId,
  });
};

export const useClientContractById = (id: number) => {
  const { user } = useAuthStore();

  return useQuery<IClientContract, Error>({
    queryKey: [
      "clientContractById",
      {
        id,
        companyId: user?.companyId,
      },
    ],
    queryFn: () => getClientContractById(id),
    enabled: id > 0 && !!user?.companyId,
  });
};

export default useClientContract;
