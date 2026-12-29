import { useQuery } from "@tanstack/react-query";
import { INotification } from "../../interfaces/INotification";
import useAuthStore from "../../store/AuthStore";
import { getAllNotifications } from "../../services/notificationService";

const useNotification = (seen: boolean) => {
  const { user } = useAuthStore();

  return useQuery<INotification[], Error>({
    queryKey: ["notificationList", { companyId: user?.companyId, seen }],
    queryFn: getAllNotifications,
  });
};

export default useNotification;
