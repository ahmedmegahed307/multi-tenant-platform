import { useQuery } from "@tanstack/react-query";
import useAuthStore from "../../../../store/AuthStore";
import ISLA from "../../../../interfaces/ISLA";
import { getAllSLAs } from "../../../../services/slaService";

const useSLA = (enabled?: boolean) => {
  const { user } = useAuthStore();

  return useQuery<ISLA[], Error>({
    queryKey: ["slaList", { isActive: true, companyId: user?.companyId }],
    queryFn: getAllSLAs,
    enabled: (enabled ?? true) && !!user?.companyId,
  });
};

export default useSLA;
