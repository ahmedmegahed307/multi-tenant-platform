import { useQuery } from "@tanstack/react-query";
import { IUser } from "../../../interfaces/IUser";
import { getUserById } from "../../../services/userService";

const useGetUserById = (id: number) => {
  return useQuery<IUser, Error>(["userById", { id }], () => getUserById(id));
};

export default useGetUserById;
