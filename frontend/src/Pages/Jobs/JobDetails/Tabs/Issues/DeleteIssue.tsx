import {
  AlertDialog,
  AlertDialogBody,
  AlertDialogCloseButton,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogOverlay,
  Button,
} from "@chakra-ui/react";
import { useRef } from "react";
import useIssueMutation from "../../../../../hooks/Settings/Issue/useIssueMutation";
import useGetJobDetails from "../../../../../hooks/Jobs/useGetJobDetails";
import useGetJobIssues from "../../../../../hooks/Jobs/useGetJobIssues";

type props = {
  isOpen: boolean;
  onClose: () => void;
  IssueId: number;
  jobId: number;
};

const DeleteIssue = ({ isOpen, onClose, IssueId, jobId }: props) => {
  const { data: issues } = useGetJobIssues(jobId);

  const cancelRef = useRef<HTMLButtonElement>(null);
  const deleteIssue = useIssueMutation(
    () => {
      onClose();
    },
    false,
    jobId
  );
  const canDelete = issues?.filter((a) => a.isActive).length > 1;

  return (
    <AlertDialog
      motionPreset="slideInBottom"
      leastDestructiveRef={cancelRef}
      onClose={onClose}
      isOpen={isOpen}
      isCentered
    >
      <AlertDialogOverlay />

      <AlertDialogContent>
        <AlertDialogHeader color={"darkred"}>Warning!</AlertDialogHeader>
        <AlertDialogCloseButton />
        <AlertDialogBody>
          {canDelete
            ? "Are you sure you want to delete this issue?"
            : "This issue cannot be deleted because it is the only issue for this job."}
        </AlertDialogBody>
        {canDelete && (
          <AlertDialogFooter>
            <Button ref={cancelRef} onClick={onClose}>
              No
            </Button>
            <Button
              colorScheme="red"
              onClick={() => {
                deleteIssue.mutate(IssueId);
              }}
              ml={3}
            >
              Yes
            </Button>
          </AlertDialogFooter>
        )}
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default DeleteIssue;
