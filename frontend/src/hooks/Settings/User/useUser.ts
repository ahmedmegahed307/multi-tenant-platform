import { useQuery } from "@tanstack/react-query";
import { IUser } from "../../../interfaces/IUser";
import { getAllUsers } from "../../../services/userService";
import useAuthStore from "../../../store/AuthStore";

const useUser = (isActive: boolean) => {
  const { user } = useAuthStore();

  return useQuery<IUser[], Error>({
    queryKey: ["usersList", { isActive: isActive, companyId: user?.companyId }],
    queryFn: getAllUsers,
  });
};
export default useUser;
