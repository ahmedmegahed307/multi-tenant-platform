import { useMutation } from "@tanstack/react-query";
import { forgotPassword } from "../../services/authService";
import ResponseData from "../../interfaces/IResponse";

const useForgotPassword = () => {
  return useMutation<ResponseData, Error, { email?: string }>(
    async (data: { email?: string }): Promise<ResponseData> => {
      return await forgotPassword(data.email);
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

export default useForgotPassword;
