import { useMutation, useQueryClient } from "@tanstack/react-query";
import { IUser } from "../../../interfaces/IUser";
import { createUser } from "../../../services/userService";
import { useToast } from "@chakra-ui/react";
import ResponseData from "../../../interfaces/IResponse";

const useCreateUser = (OnClose: () => void) => {
  const queryClient = useQueryClient();
  const toast = useToast();

  return useMutation<ResponseData, Error, IUser>(
    async (user: IUser): Promise<ResponseData> => {
      return await createUser(user);
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: ["usersList"],
        });

        toast({
          title: "Success",
          description: "user has been created successfully!",
          status: "success",
          duration: 1000,
          position: "top",
          isClosable: true,
        });
        OnClose();
      },
      onError: (error: any) => {
        toast({
          title: "Error",
          description: error?.response?.data?.Message ?? error.message,
          status: "error",
          duration: 5000,
          position: "top",
          isClosable: true,
        });
      },
    }
  );
};

export default useCreateUser;
