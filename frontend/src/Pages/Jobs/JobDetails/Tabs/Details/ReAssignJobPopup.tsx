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
  reAssignJobModal: any;
}

const ReAssignJobPopup = ({ job, reAssignJobModal }: Props) => {
  const { user } = useAuthStore();
  const cancelRef = useRef<HTMLButtonElement>(null);

  //Notification Query
  const notificationQuery = useCreateNotification();
  //JobAction Query
  const jobActionQuery = useCreateJobAction(job?.id);

  //JobStatus Mutation
  const jobStatusMutation = useJobStatusMutation();

  const handleReassignJob = async () => {
    jobStatusMutation.mutateAsync({
      jobId: job?.id,
      status: EJobStatus.REASSIGNED.toString(),
      id: EJobStatus.ASSIGNED,
    });

    reAssignJobModal.onClose();

    const jobAction: IJobAction = {
      source: "Admin",
      actionDate: new Date(),
      comments: EJobActionComments.REASSIGNED,
      jobActionTypeId: EJobActionType.Assigned,
      createdByUserId: user?.id,
      jobId: job?.id,
    };
    jobActionQuery.mutateAsync(jobAction);

    const notification: INotification = {
      message: `${ENotification.JOBREASSIGN} ${job?.externalId}`,
      createdByUserId: user?.id,
      companyId: user?.companyId,
    };
    notificationQuery.mutateAsync(notification);
  };
  return (
    <AlertDialog
      motionPreset="slideInBottom"
      leastDestructiveRef={cancelRef}
      onClose={reAssignJobModal.onClose}
      isOpen={reAssignJobModal.isOpen}
      isCentered
    >
      <AlertDialogOverlay />

      <AlertDialogContent>
        <AlertDialogHeader color={"darkred"}>Warning!</AlertDialogHeader>
        <AlertDialogCloseButton />
        <AlertDialogBody>
          Are you sure you want to reassign this job?
        </AlertDialogBody>

        <AlertDialogFooter>
          <Button ref={cancelRef} onClick={reAssignJobModal.onClose}>
            No
          </Button>
          <Button colorScheme="red" onClick={handleReassignJob} ml={3}>
            Yes
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default ReAssignJobPopup;
