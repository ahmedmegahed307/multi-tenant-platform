import { createContactUsMessage } from "../../services/contactUsMessageService";
import { IContactUsMessage } from "../../interfaces/IContactUsMessage";
import IResponseData from "../../interfaces/IResponse";
import { useMutation } from "@tanstack/react-query";
import { useToast } from "@chakra-ui/react";
import { ErrorOption } from "react-hook-form";

const useCreateContactUsMessage = (
  setIsSubmitting: React.Dispatch<React.SetStateAction<boolean>>,
  cleanFields: () => void,
  setError: (
    name: "root" | "message" | "fullName" | "email" | `root.${string}`,
    error: ErrorOption,
    options?: {
      shouldFocus: boolean;
    },
  ) => void,
) => {
  const toast = useToast();

  return useMutation<IResponseData, Error, IContactUsMessage>(
    async (contactUsMessage: IContactUsMessage): Promise<IResponseData> => {
      const result = await createContactUsMessage(contactUsMessage);

      return result;
    },
    {
      onSuccess: () => {
        toast({
          title: "Success",
          description: "Message sent successfully!",
          status: "success",
          duration: 1000,
          position: "top",
          isClosable: true,
        });
        cleanFields();
        setIsSubmitting(false);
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
        setError("root", { message: "Something went wrong. Try again later." });
        setIsSubmitting(false);
      },
    },
  );
};

export default useCreateContactUsMessage;
