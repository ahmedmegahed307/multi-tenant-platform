import { useQuery } from "@tanstack/react-query";
import useAuthStore from "../../store/AuthStore";
import { GetِAssetCreationData } from "../../services/generalDataService";

const useAssetCreationData = (isAccessedFromClientPortal?: Boolean) => {
  const { user } = useAuthStore();

  return useQuery<any[], Error>({
    queryKey: [
      "assetCreationData",
      { tenantId: isAccessedFromClientPortal ? 3 : user?.tenantId },
    ],
    queryFn: GetِAssetCreationData,
  });
};
export default useAssetCreationData;
