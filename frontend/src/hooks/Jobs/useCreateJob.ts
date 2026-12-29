import { useMutation, useQueryClient } from "@tanstack/react-query";
import Swal from "sweetalert2";
import { createJob } from "../../services/jobService";
import { IJob } from "../../interfaces/IJob";
import useCreateJobAction from "./useCreateJobAction";
import { IJobAction } from "../../interfaces/IJobAction";
import { EJobActionComments } from "../../enums/EJobActionComments";
import { EJobActionType } from "../../enums/EJobActionType";
import useAuthStore from "../../store/AuthStore";
import useCreateNotification from "../Notification/useCreateNotification";
import { INotification } from "../../interfaces/INotification";
import { ENotification } from "../../enums/ENotification";
import { useNavigate } from "react-router-dom";
import useCreateIssue from "../Settings/Issue/useCreateIssue";
import { IJobIssue } from "../../interfaces/IJobIssue";
import ResponseData from "../../interfaces/IResponse";
import { useToast } from "@chakra-ui/react";

const useCreateJob = (isAttachmentAdded?: boolean, isPendingJob?: boolean) => {
  const queryClient = useQueryClient();
  const { user } = useAuthStore();
  const jobActionQuery = useCreateJobAction(0);
  const toast = useToast();

  const notificationQuery = useCreateNotification();
  const issueQuery = useCreateIssue();
  const navigate = useNavigate();

  return useMutation<ResponseData, Error, IJob>(
    async (job: IJob): Promise<ResponseData> => {
      return await createJob(job);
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
        const issue: IJobIssue = {
          jobId: responseData.data.id,
        };
        notificationQuery.mutateAsync(notification);
        queryClient.invalidateQueries({
          queryKey: ["jobsList"],
        });
        queryClient.invalidateQueries({
          queryKey: ["scheduler", { companyId: user?.companyId }],
        });

        

        // Redirect to the newly created job's URL
        if (isPendingJob) {
          setTimeout(() => {
            toast({
              title: "Success",
              description:
              `Your request has been sent. Here is your call number: ${responseData.data.id}`,
              status: "success",
              duration: 5000,
              position: "top",
              isClosable: true,
            });
            
            navigate("/clientPortal/jobs/pending");
          }, 2000);
        } else if (!isAttachmentAdded) {
          setTimeout(() => {
            if (responseData && responseData.data) {
              const jobId = responseData.data.id;
              navigate(`/jobs/${jobId}`);
            }
          }, 1000);
        }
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

export default useCreateJob;
