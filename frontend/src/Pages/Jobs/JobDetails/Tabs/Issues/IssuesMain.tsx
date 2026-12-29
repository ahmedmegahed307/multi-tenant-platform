import { useState } from "react";
import IssueList from "./IssueList";
import CreateIssue, { CreateIssueValidation } from "./CreateIssue";
import { Button, Drawer, Flex, Spacer, useDisclosure } from "@chakra-ui/react";
import { AddIcon } from "@chakra-ui/icons";
import { IJobIssue } from "../../../../../interfaces/IJobIssue";
import useCreateIssue from "../../../../../hooks/Settings/Issue/useCreateIssue";
import useIssueMutation from "../../../../../hooks/Settings/Issue/useIssueMutation";
import DeleteIssue from "./DeleteIssue";
import UpdateIssue, { UpdateIssueValidation } from "./UpdateIssue";
import useGetJobIssues from "../../../../../hooks/Jobs/useGetJobIssues";
import IsLoading from "../../../../GeneralComponents/IsLoading";
import IsError from "../../../../GeneralComponents/IsError";
import useGetJobDetails from "../../../../../hooks/Jobs/useGetJobDetails";
import { EJobStatus } from "../../../../../enums/EJobStatus";

interface JobIssuesProps {
  jobId: number;
}

const IssuesMain = ({ jobId }: JobIssuesProps) => {
  const { data: issues, isLoading, isError } = useGetJobIssues(jobId);
  const { data: job } = useGetJobDetails(jobId);

  //create
  const createModal = useDisclosure();

  const createIssueQuery = useCreateIssue(() => {
    createModal.onClose();
  }, jobId);

  const handleCreateForm = (data: CreateIssueValidation) => {
    createIssueQuery.mutateAsync({
      jobId: jobId,
      jobIssuePriority: data.jobIssuePriority,
      description: data.description,
      assetIds: data.assetIds,
      isActive: true,
    });
  };

  //update
  const updateModal = useDisclosure();

  const [updateIssue, setUpdateIssue] = useState<IJobIssue>();

  const IssueMutation = useIssueMutation(
    () => {
      updateModal.onClose();
    },
    true,
    jobId,
  );

  const handleUpdateForm = (data: UpdateIssueValidation) => {
    if (!updateIssue) return;

    const existingAssetIds =
      updateIssue.assetIds ??
      (updateIssue.assetId && updateIssue.assetId > 0
        ? [updateIssue.assetId]
        : []);

    const assetsChanged =
      existingAssetIds.length !== data.assetIds.length ||
      existingAssetIds.some((id) => !data.assetIds.includes(id));

    const updatedJobIssue: IJobIssue = {
      id: updateIssue?.id,
      jobId: jobId,
      jobIssuePriority: data.jobIssuePriority,
      description: data.description,
      resolution: data?.resolution,
      isActive: true,
      jobSessionId: updateIssue?.jobSessionId || undefined,
      assignedEngId: updateIssue?.assignedEngId,

      // Only update asset associations if the selection changed.
      // An empty array explicitly removes all assets.
      ...(assetsChanged ? { assetIds: data.assetIds } : {}),
    };

    IssueMutation.mutate(updatedJobIssue);
  };

  //delete
  const deleteModal = useDisclosure();

  const [deleteIssueId, setDeleteIssueId] = useState(0);

  if (isLoading) return <IsLoading />;
  if (isError) return <IsError />;

  return (
    <>
      {(job?.jobStatus?.id == EJobStatus.ASSIGNED ||
        job?.jobStatus?.id == EJobStatus.OPEN) && (
        <Flex direction={"column"} alignItems="center">
          <Flex w={"full"} direction={"row"}>
            <Spacer />

            <Button
              leftIcon={<AddIcon />}
              my={4}
              variant="outline"
              size="md"
              onClick={() => {
                createModal.onOpen();
              }}
            >
              Add
            </Button>
          </Flex>
        </Flex>
      )}

      <IssueList
        issues={issues}
        setDeleteIssueId={setDeleteIssueId}
        deleteModal={deleteModal}
        setUpdateIssue={setUpdateIssue}
        updateModal={updateModal}
      />

      {/* Create Modal */}
      <Drawer
        size={{
          base: "sm",
          lg: "lg",
        }}
        onClose={() => {
          createModal.onClose();
        }}
        isOpen={createModal.isOpen}
      >
        <CreateIssue onSubmit={handleCreateForm} clientId={job?.client?.id} />
      </Drawer>

      {/* Update modal */}
      <Drawer
        onClose={updateModal.onClose}
        isOpen={updateModal.isOpen}
        size={{
          base: "sm",
          lg: "lg",
        }}
      >
        {updateModal.isOpen && updateIssue && (
          <UpdateIssue
            key={updateIssue.id}
            onSubmit={handleUpdateForm}
            defaultValue={updateIssue}
            clientId={job?.client?.id}
          />
        )}
      </Drawer>

      {/* Delete Modal */}
      <DeleteIssue
        isOpen={deleteModal.isOpen}
        onClose={deleteModal.onClose}
        IssueId={deleteIssueId}
        jobId={jobId}
      />
    </>
  );
};

export default IssuesMain;
