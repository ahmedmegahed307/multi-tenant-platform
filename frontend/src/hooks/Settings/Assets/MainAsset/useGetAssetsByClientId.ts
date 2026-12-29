import { useQuery } from "@tanstack/react-query";
import { getAllAssetsByClientId } from "../../../../services/mainAssetService";
import { IAsset } from "../../../../interfaces/IAsset";

const useGetAssetsByClientId = (clientId: number) => {
  return useQuery<IAsset[], Error>(["assetsByClientId", { clientId }], () =>
    getAllAssetsByClientId(clientId)
  );
};

export default useGetAssetsByClientId;
