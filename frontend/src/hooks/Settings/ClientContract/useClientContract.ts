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
        tenantId: user?.tenantId,
        clientId,
        isActive,
      },
    ],
    queryFn: () => getAllClientContracts(clientId, isActive),
    enabled: !!user?.tenantId,
  });
};

export const useClientContractById = (id: number) => {
  const { user } = useAuthStore();

  return useQuery<IClientContract, Error>({
    queryKey: [
      "clientContractById",
      {
        id,
        tenantId: user?.tenantId,
      },
    ],
    queryFn: () => getClientContractById(id),
    enabled: id > 0 && !!user?.tenantId,
  });
};

export default useClientContract;
