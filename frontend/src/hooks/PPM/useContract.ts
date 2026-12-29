import { useQuery } from "@tanstack/react-query";

import useAuthStore from "../../store/AuthStore";
import { getContractList } from "../../services/PPMService";
import { IContract } from "../../interfaces/IContract";

const useContract = (isActive: boolean) => {
  const { user } = useAuthStore();

  return useQuery<IContract[], Error>({
    queryKey: [
      "contractList",
      { isActive: isActive, companyId: user?.companyId },
    ],
    queryFn: getContractList,
  });
};

export default useContract;
