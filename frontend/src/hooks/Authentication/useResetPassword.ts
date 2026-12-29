import { useMutation } from "@tanstack/react-query";
import { resetPassword } from "../../services/authService";
import ResponseData from "../../interfaces/IResponse";

const useResetPassword = () => {
  return useMutation<
    ResponseData,
    Error,
    { email: string; password: string; code: string }
  >(
    async (data: {
      email: string;
      password: string;
      code: string;
    }): Promise<ResponseData> => {
      return await resetPassword(data.email, data.password, data.code);
    },
    {
      // onSuccess: () => {
      // },
      onError: (error: any) => {
        return error?.response?.data?.Message || error.message;
      },
    }
  );
};

export default useResetPassword;
