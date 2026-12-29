import { useMutation, useQueryClient } from "@tanstack/react-query";
import { IUserProfilePhoto } from "../../../../interfaces/IUserProfilePhoto";
import {
  deleteUserPhoto,
  updateUserPhoto,
} from "../../../../services/userService";
import ResponseData from "../../../../interfaces/IResponse";
import { useToast } from "@chakra-ui/react";

const useUserPhotoMutation = () => {
  const queryClient = useQueryClient();
  const toast = useToast();

  return useMutation<ResponseData, Error, IUserProfilePhoto>(
    async (data: IUserProfilePhoto): Promise<ResponseData> => {
      if (data.action === "delete") {
        return await deleteUserPhoto(data.userId);
      }

      return await updateUserPhoto(data.userId, data.userPhoto as File);
    },
    {
      onSuccess: (_response, variables) => {
        queryClient.invalidateQueries({
          queryKey: ["userById"],
        });

        toast({
          title: "Success",
          description:
            variables.action === "delete"
              ? "Photo has been deleted successfully!"
              : "Photo has been updated successfully!",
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
    },
  );
};

export default useUserPhotoMutation;
