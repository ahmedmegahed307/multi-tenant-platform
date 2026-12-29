import { useQuery } from "@tanstack/react-query";
import { IUser } from "../../../interfaces/IUser";
import { getAllEngineers } from "../../../services/userService";
import useAuthStore from "../../../store/AuthStore";

const useEngineer = (isActive: boolean, enabled?: boolean) => {
  const { user } = useAuthStore();

  return useQuery<IUser[], Error>({
    queryKey: [
      "engineersList",
      { isActive: isActive, companyId: user?.companyId },
    ],
    queryFn: getAllEngineers,
    enabled: enabled ? enabled : true,
  });
};
export default useEngineer;
