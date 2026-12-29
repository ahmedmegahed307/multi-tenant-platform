import { useMutation, useQueryClient } from "@tanstack/react-query";
import Swal from "sweetalert2";
import { initialSignup } from "../../services/authService";
import { SignUpValidation } from "../../Pages/Authentication/SignUp";
import { useNavigate } from "react-router-dom";
import { useToast } from "@chakra-ui/react";
import ResponseData from "../../interfaces/IResponse";

const useInitialSignUpValidation = () => {
  const toast = useToast();
  const navigate = useNavigate();

  return useMutation<ResponseData, Error, SignUpValidation>(
    async (signUp: SignUpValidation): Promise<ResponseData> => {
      return await initialSignup(signUp);
    },
    {
      onSuccess: () => {
        // toast({
        //   title: "Success",
        //   description:
        //     "A confirmation email has been sent to your email address. Please check your email to complete the registration.",
        //   status: "success",
        //   // duration: 10000,
        //   position: "top",
        //   isClosable: true,
        // });
        navigate("/signup-confirmation");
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

export default useInitialSignUpValidation;
