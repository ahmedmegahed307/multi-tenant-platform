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
  closeJobModal: any;
}

const CloseJobPopup = ({ job, closeJobModal }: Props) => {
  const { user } = useAuthStore();
  const cancelRef = useRef<HTMLButtonElement>(null);

  //Notification Query
  const notificationQuery = useCreateNotification();
  //JobAction Query
  const jobActionQuery = useCreateJobAction(job?.id);

  //JobStatus Mutation
  const jobStatusMutation = useJobStatusMutation();

  const handleCloseJob = async () => {
    jobStatusMutation.mutateAsync({
      jobId: job?.id,
      status: EJobStatus.CLOSED.toString(),
      id: EJobStatus.CLOSED,
    });

    closeJobModal.onClose();

    const jobAction: IJobAction = {
      source: "Admin",
      actionDate: new Date(),
      comments: EJobActionComments.CLOSED,
      jobActionTypeId: EJobActionType.Closed,
      createdByUserId: user?.id,
      jobId: job?.id,
    };
    jobActionQuery.mutateAsync(jobAction);

    const notification: INotification = {
      message: `${ENotification.JOBCLOSE} ${job?.externalId}`,
      createdByUserId: user?.id,
      companyId: user?.companyId,
    };
    notificationQuery.mutateAsync(notification);
  };
  return (
    <AlertDialog
      motionPreset="slideInBottom"
      leastDestructiveRef={cancelRef}
      onClose={closeJobModal.onClose}
      isOpen={closeJobModal.isOpen}
      isCentered
    >
      <AlertDialogOverlay />

      <AlertDialogContent>
        <AlertDialogHeader color={"darkred"}>Warning!</AlertDialogHeader>
        <AlertDialogCloseButton />
        <AlertDialogBody>
          Are you sure you want to close this job?
        </AlertDialogBody>

        <AlertDialogFooter>
          <Button ref={cancelRef} onClick={closeJobModal.onClose}>
            No
          </Button>
          <Button colorScheme="red" onClick={handleCloseJob} ml={3}>
            Yes
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default CloseJobPopup;
