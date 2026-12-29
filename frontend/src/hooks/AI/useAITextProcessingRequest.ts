import { useMutation } from "@tanstack/react-query";
import Swal from "sweetalert2";
import { textProcessingRequest } from "../../services/AIService";
import { IAITextProcessingRequest } from "../../interfaces/IAITextProcessingRequest";
import { useState } from "react";
import { useJobQueryStore } from "../../store/AIJobQueryStore";
import { useNavigate } from "react-router-dom";
import ResponseData from "../../interfaces/IResponse";
import { AICheckCreateJobInfoStore } from "../../store/AICheckCreateJobInfoStore";
import { useDynamicReportStore } from "../../store/DynamicReportSore";
import { useToast } from "@chakra-ui/react";

const useAITextProcessingRequest = () => {
  const navigate = useNavigate();
  const toast = useToast();
  //Notification Query
  const [responseData, setResponseData] = useState<any>(null);
  const jobQueryStore = useJobQueryStore();
  const dynamicReportStore = useDynamicReportStore();
  const checkCreateJobInfoStore = AICheckCreateJobInfoStore();

  return useMutation<ResponseData, Error, IAITextProcessingRequest>(
    async (request: IAITextProcessingRequest): Promise<ResponseData> => {
      const response = await textProcessingRequest(request);
      setResponseData(response);
      return response;
    },
    {
      onSuccess: async (responseFromBackend) => {
        if (responseFromBackend.message == "CreateJobInfoCheck") {
          checkCreateJobInfoStore.setJobInfoResult(responseFromBackend.data);
          checkCreateJobInfoStore.setIsConfirmCreateJobPopUp(true);
        } else if (responseFromBackend.message == "JobQueryReport") {
          jobQueryStore.setIsAISearch(true);
          jobQueryStore.setJobQueryResult(responseFromBackend.data);
          navigate("/reports/jobQuery");
        }
        else{
        dynamicReportStore.setReportResult(responseFromBackend.data);
        navigate("/reports/dynamic");
        }
      },
      onError: (error: any) => {
       
        toast({
          title: "Error",
          description: error?.response?.data?.message?? "I couldn't determine your intent. Please check the info icon for more details.",
          status: "error",
          duration: 5000,
          position: "top",
          isClosable: true,
        });
      },
    }
  );
};

export default useAITextProcessingRequest;
