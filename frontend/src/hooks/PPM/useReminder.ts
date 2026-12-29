import { useQuery } from "@tanstack/react-query";

import useAuthStore from "../../store/AuthStore";
import { getReminderList } from "../../services/PPMService";
import { IReminder } from "../../interfaces/IReminder";

const useReminder = (isActive: boolean) => {
  const { user } = useAuthStore();

  return useQuery<IReminder[], Error>({
    queryKey: [
      "reminderList",
      { isActive: isActive, companyId: user?.companyId },
    ],
    queryFn: getReminderList,
  });
};

export default useReminder;
