import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useToast } from "@chakra-ui/react";
import { activateUser } from "../../../services/authService";

const useActivateUserMutation = () => {
  const queryClient = useQueryClient();
  const toast = useToast();

  return useMutation({
    mutationFn: (userId: number) => activateUser(userId),

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["users"],
      });
       await queryClient.invalidateQueries({
        queryKey: ["userById"],
      });


      toast({
        title: "User activated successfully",
        description: "The activation email has been sent to the user.",
        status: "success",
        duration: 4000,
        isClosable: true,
       position: "top",
      });
    },

    onError: (error: any) => {
      toast({
        title: "Failed to activate user",
        description:
          error?.response?.data?.message ||
          "An error occurred while activating the user.",
        status: "error",
        duration: 4000,
        isClosable: true,
      });
    },
  });
};

export default useActivateUserMutation;