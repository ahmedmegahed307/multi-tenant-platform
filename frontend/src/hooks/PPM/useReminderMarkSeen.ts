import { useMutation, useQueryClient } from "@tanstack/react-query";
import Swal from "sweetalert2";
import { reminderMarkSeen } from "../../services/PPMService";
import ResponseData from "../../interfaces/IResponse";
import { useToast } from "@chakra-ui/react";

const useReminderMarkSeen = () => {
  const queryClient = useQueryClient();
  const toast = useToast();
  return useMutation<ResponseData, Error, number[]>(
    async (remindersId: number[]): Promise<ResponseData> => {
      return await reminderMarkSeen(remindersId);
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: ["reminderList"],
        });
        queryClient.invalidateQueries({
          queryKey: ["contractById"],
        });

        
        toast({
          title: "Success",
          description:
            "Reminder(s) marked as seen successfully!",
          status: "success",
          duration: 5000,
          position: "top",
          isClosable: true,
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

export default useReminderMarkSeen;
