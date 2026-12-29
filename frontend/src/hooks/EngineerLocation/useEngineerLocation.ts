import { useQuery } from "@tanstack/react-query";
import { getLatestEngineerLocationsToday } from "../../services/engineerLocationService";
import { IEngineerLocation } from "../../interfaces/IEngineerLocaton";
import useAuthStore from "../../store/AuthStore";

export const useGetLatestEngineerLocationsToday = () => {
  const { user } = useAuthStore();
  const companyId = user.companyId;

  return useQuery<IEngineerLocation[], Error>(
    ["engineerLocationsToday", { companyId }],
    () => getLatestEngineerLocationsToday(companyId),
    {
      enabled: companyId > 0,

      refetchInterval: 30000,
    },
  );
};
