import { useQuery } from "@tanstack/react-query";
import useAuthStore from "../../../../store/AuthStore";
import { IAsset } from "../../../../interfaces/IAsset";
import { getAllAssets } from "../../../../services/mainAssetService";

const useAsset = () => {
  const { user } = useAuthStore();

  return useQuery<IAsset[], Error>({
    queryKey: ["assetList", { isActive: true, companyId: user?.companyId }],
    queryFn: getAllAssets,
  });
};

export default useAsset;
