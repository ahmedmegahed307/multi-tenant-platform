import { useMutation, useQueryClient } from "@tanstack/react-query";
import Swal from "sweetalert2";
import {
  deleteNotifications,
  markNotificationsAsRead,
} from "../../services/notificationService";
import useAuthStore from "../../store/AuthStore";
import { useToast } from "@chakra-ui/react";

const useNotificationMutation = (isUpdate: boolean) => {
  const { user } = useAuthStore();
  const queryClient = useQueryClient();
  const toast = useToast();

  return useMutation<null, Error, number[]>(
    async (ids: number[]) => {
      if (isUpdate) {
        await markNotificationsAsRead(ids);
        return null;
      } else {
        await deleteNotifications(ids);
        return null;
      }
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: [
            "notificationList",
            { companyId: user?.companyId, seen: false },
          ],
        });
        queryClient.invalidateQueries({
          queryKey: [
            "notificationList",
            { companyId: user?.companyId, seen: true },
          ],
        });
      },
      onError: (error: any) => {
        toast({
          title: "Error",
          description: error?.response?.data?.Message || error.message,
          status: "error",
          duration: 10000,
          position: "top",
          isClosable: true,
        });
      },
    }
  );
};

export default useNotificationMutation;
