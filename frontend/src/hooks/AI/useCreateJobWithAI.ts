import { useMutation, useQueryClient } from "@tanstack/react-query";
import Swal from "sweetalert2";
import { IJob } from "../../interfaces/IJob";
import { IJobAction } from "../../interfaces/IJobAction";
import { EJobActionComments } from "../../enums/EJobActionComments";
import { EJobActionType } from "../../enums/EJobActionType";
import useAuthStore from "../../store/AuthStore";
import useCreateNotification from "../Notification/useCreateNotification";
import { INotification } from "../../interfaces/INotification";
import { ENotification } from "../../enums/ENotification";
import { useNavigate } from "react-router-dom";
import useCreateJobAction from "../Jobs/useCreateJobAction";
import { createJobByAI } from "../../services/AIService";
import ResponseData from "../../interfaces/IResponse";
import { useToast } from "@chakra-ui/react";

const useCreateJobWithAI = (isAttachmentAdded?: boolean) => {
  const queryClient = useQueryClient();
  const { user } = useAuthStore();
  const jobActionQuery = useCreateJobAction(0);
  //Notification Query
  const notificationQuery = useCreateNotification();
  const navigate = useNavigate();
const toast = useToast();
  return useMutation<ResponseData, Error, IJob>(
    async (job: IJob): Promise<ResponseData> => {
      return await createJobByAI(job);
    },
    {
      onSuccess: (responseData) => {
        const jobAction: IJobAction = {
          source: "Admin",
          actionDate: new Date(),
          comments: EJobActionComments.Created,
          jobActionTypeId: EJobActionType.Created,
          createdByUserId: user?.id,
          jobId: responseData.data.id,
        };
        jobActionQuery.mutateAsync(jobAction);
        const notification: INotification = {
          message: `${ENotification.JOBCREATE} ${responseData.data.externalId} `,
          createdByUserId: user?.id,
          companyId: user?.companyId,
        };
        notificationQuery.mutateAsync(notification);
        queryClient.invalidateQueries({
          queryKey: ["jobsList"],
        });

        
        toast({
          title: "Success",
          description:
            "Job has been created successfully!",
          status: "success",
          // duration: 10000,
          position: "top",
          isClosable: true,
        });

        setTimeout(() => {
          if (responseData && responseData.data) {
            const jobId = responseData.data.id;
            const newTab = window.open(`/jobs/${jobId}`, "_blank");
            if (newTab) {
              newTab.focus();
            }
          }
        }, 200);
      },
      onError: (error: any) => {
       
      toast({
        title: "Error",
        description: error?.response?.data?.Message,
        status: "error",
        duration: 10000,
        position: "top",
        isClosable: true,
      });
    },
  }
  );
};

export default useCreateJobWithAI;
