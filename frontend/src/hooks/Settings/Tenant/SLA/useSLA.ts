import { useQuery } from "@tanstack/react-query";
import useAuthStore from "../../../../store/AuthStore";
import ISLA from "../../../../interfaces/ISLA";
import { getAllSLAs } from "../../../../services/slaService";

const useSLA = (enabled?: boolean) => {
  const { user } = useAuthStore();

  return useQuery<ISLA[], Error>({
    queryKey: ["slaList", { isActive: true, tenantId: user?.tenantId }],
    queryFn: getAllSLAs,
    enabled: (enabled ?? true) && !!user?.tenantId,
  });
};

export default useSLA;
