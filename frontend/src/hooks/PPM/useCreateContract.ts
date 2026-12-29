import { useMutation, useQueryClient } from "@tanstack/react-query";
import Swal from "sweetalert2";
import { IContract } from "../../interfaces/IContract";
import { createContract } from "../../services/PPMService";
import { useNavigate } from "react-router-dom";
import ResponseData from "../../interfaces/IResponse";
import { useToast } from "@chakra-ui/react";

const useCreateContract = () => {
  const queryClient = useQueryClient();
  const toast = useToast();

  const navigate = useNavigate();
  return useMutation<ResponseData, Error, IContract>(
    async (contract: IContract): Promise<ResponseData> => {
      return await createContract(contract);
    },
    {
      onSuccess: (response) => {
        queryClient.invalidateQueries({
          queryKey: ["contractList"],
        });

       
        toast({
          title: "Success",
          description:
            "Contract has been created successfully!",
          status: "success",
          duration: 5000,
          position: "top",
          isClosable: true,
        });

        setTimeout(() => {
          navigate(`/globalSettings/ppm/contracts/${response.data.id}/edit`);
        }, 1000);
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

export default useCreateContract;
