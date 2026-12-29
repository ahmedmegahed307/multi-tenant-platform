import { useMutation } from "@tanstack/react-query";
import { confirmCode } from "../../services/authService";
import ResponseData from "../../interfaces/IResponse";

const useConfirmCode = () => {
  return useMutation<ResponseData, Error, { email: string; code: string }>(
    async (data: { email: string; code: string }): Promise<ResponseData> => {
      return await confirmCode(data.email, data.code);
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

export default useConfirmCode;
