import { useMutation, useQueryClient } from "@tanstack/react-query";
import Swal from "sweetalert2";
import { generateVisits } from "../../services/PPMService";
import ResponseData from "../../interfaces/IResponse";
import { useToast } from "@chakra-ui/react";

const useGenerateVisit = () => {
  const queryClient = useQueryClient();
  const toast = useToast();

  return useMutation<ResponseData, Error, number[]>(
    async (visitsId: number[]): Promise<ResponseData> => {
      return await generateVisits(visitsId);
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: ["visitList"],
        });
        queryClient.invalidateQueries({
          queryKey: ["contractById"],
        });
        toast({
          title: "Success",
          description:
            "Visit(s) generated successfully!",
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
    }
  );
};

export default useGenerateVisit;
