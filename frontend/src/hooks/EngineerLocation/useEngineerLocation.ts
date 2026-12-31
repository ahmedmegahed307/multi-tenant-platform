import { useQuery } from "@tanstack/react-query";
import { getLatestEngineerLocationsToday } from "../../services/engineerLocationService";
import { IEngineerLocation } from "../../interfaces/IEngineerLocaton";
import useAuthStore from "../../store/AuthStore";

export const useGetLatestEngineerLocationsToday = () => {
  const { user } = useAuthStore();
  const tenantId = user.tenantId;

  return useQuery<IEngineerLocation[], Error>(
    ["engineerLocationsToday", { tenantId }],
    () => getLatestEngineerLocationsToday(tenantId),
    {
      enabled: tenantId > 0,

      refetchInterval: 30000,
    },
  );
};
