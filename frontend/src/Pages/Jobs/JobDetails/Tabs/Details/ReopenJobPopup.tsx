import { useRef } from "react";
import {
  Button,
  AlertDialog,
  AlertDialogOverlay,
  AlertDialogContent,
  AlertDialogCloseButton,
  AlertDialogHeader,
  AlertDialogBody,
  AlertDialogFooter,
} from "@chakra-ui/react";
import { IJob } from "../../../../../interfaces/IJob";
import useAuthStore from "../../../../../store/AuthStore";
import { EJobStatus } from "../../../../../enums/EJobStatus";
import { IJobAction } from "../../../../../interfaces/IJobAction";
import { EJobActionComments } from "../../../../../enums/EJobActionComments";
import { EJobActionType } from "../../../../../enums/EJobActionType";
import useCreateJobAction from "../../../../../hooks/Jobs/useCreateJobAction";
import useJobStatusMutation from "../../../../../hooks/Jobs/useJobStatusMutation";
import { INotification } from "../../../../../interfaces/INotification";
import { ENotification } from "../../../../../enums/ENotification";
import useCreateNotification from "../../../../../hooks/Notification/useCreateNotification";

interface Props {
  job: IJob | undefined;
  reopenJobModal: any;
}

const ReopenJobPopup = ({ job, reopenJobModal }: Props) => {
  const { user } = useAuthStore();
  const cancelRef = useRef<HTMLButtonElement>(null);

  //Notification Query
  const notificationQuery = useCreateNotification();
  //JobAction Query
  const jobActionQuery = useCreateJobAction(job?.id);

  //JobStatus Mutation
  const jobStatusMutation = useJobStatusMutation();

  const handleReopenJob = async () => {
    jobStatusMutation.mutateAsync({
      jobId: job?.id,
      id: EJobStatus.OPEN,
      status: EJobStatus.REOPEN.toString(),
      leadEngineerId: null,
    });
    reopenJobModal.onClose();

    const jobAction: IJobAction = {
      source: "Admin",
      actionDate: new Date(),
      comments: EJobActionComments.REOPENED,
      jobActionTypeId: EJobActionType.Reopened,
      createdByUserId: user?.id,
      jobId: job?.id,
    };
    jobActionQuery.mutateAsync(jobAction);
    const notification: INotification = {
      message: `${ENotification.JOBREOPEN} ${job?.externalId}`,
      createdByUserId: user?.id,
      companyId: user?.companyId,
    };
    notificationQuery.mutateAsync(notification);
  };
  return (
    <AlertDialog
      motionPreset="slideInBottom"
      leastDestructiveRef={cancelRef}
      onClose={reopenJobModal.onClose}
      isOpen={reopenJobModal.isOpen}
      isCentered
    >
      <AlertDialogOverlay />

      <AlertDialogContent>
        <AlertDialogHeader color={"darkred"}>Warning!</AlertDialogHeader>
        <AlertDialogCloseButton />
        <AlertDialogBody>
          Are you sure you want to reopen this job? all related engineers data
          will be lost.
        </AlertDialogBody>

        <AlertDialogFooter>
          <Button ref={cancelRef} onClick={reopenJobModal.onClose}>
            No
          </Button>
          <Button colorScheme="red" onClick={handleReopenJob} ml={3}>
            Yes
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default ReopenJobPopup;
