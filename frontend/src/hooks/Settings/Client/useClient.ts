import { useQuery } from "@tanstack/react-query";
import useAuthStore from "../../../store/AuthStore";
import { getAllClients } from "../../../services/clientService";
import { IClient } from "../../../interfaces/IClient";

const useClient = (enabled?: boolean) => {
  const { user } = useAuthStore();

  return useQuery<IClient[], Error>({
    queryKey: ["clientList", { isActive: true, companyId: user?.companyId }],
    queryFn: getAllClients,
    enabled: enabled ? enabled : true,
  });
};

export default useClient;
