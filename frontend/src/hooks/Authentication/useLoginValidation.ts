import { useMutation, useQueryClient } from "@tanstack/react-query";
import Swal from "sweetalert2";
import { LoginInValidation } from "../../Pages/Authentication/Login";
import { login } from "../../services/authService";
import ResponseData from "../../interfaces/IResponse";

const useLoginValidation = () => {
  const queryClient = useQueryClient();

  return useMutation<ResponseData, Error, LoginInValidation>(
    async (signin: LoginInValidation): Promise<ResponseData> => {
      return await login(signin);
    },
    {
      onSuccess: () => {},
      onError: (error: any) => {

        return error?.response?.data?.Message || error.message;
      },
    }
  );
};

export default useLoginValidation;
