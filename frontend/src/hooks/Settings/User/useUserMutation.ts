import { useMutation, useQueryClient } from "@tanstack/react-query";
import Swal from "sweetalert2";

import { IUser } from "../../../interfaces/IUser";
import {
  deleteUser,
  restoreUser,
  updateUser,
} from "../../../services/userService";
import ResponseData from "../../../interfaces/IResponse";
import { useToast } from "@chakra-ui/react";
import { activateUser } from "../../../services/authService";

const useUserMutation = (
  onUpdateOrDelete: () => void,
  isUpdate: boolean,
  isRestore?: boolean,
) => {
  const queryClient = useQueryClient();
  const toast = useToast();

  return useMutation<ResponseData, Error, IUser | number>(
    async (user: IUser | number): Promise<ResponseData> => {
      if (isUpdate) {
        const id = (user as IUser).id;
        return await updateUser(id ?? 0, user);
      } else if (isRestore) {
         await restoreUser(user as number);
         await activateUser(user as number);
         return;

      } else {
        const id = user as number;
        return await deleteUser(id);
      }
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: ["usersList"],
        });
        queryClient.invalidateQueries({
          queryKey: ["userById"],
        });
        // handle success
        toast({
          title: "Success",
          description: isUpdate
            ? "User has been updated successfully!"
            : isRestore
            ? "User has been activated successfully!"
            : "User has been deactivated successfully!",
          status: "success",
          duration: 5000,
          position: "top",
          isClosable: true,
        });
        onUpdateOrDelete();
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

export default useUserMutation;
