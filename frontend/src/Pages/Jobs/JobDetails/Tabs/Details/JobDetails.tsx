import {
  Flex,
  VStack,
  Button,
  useDisclosure,
  Modal,
  useBreakpointValue,
  Grid,
  GridItem,
  ButtonGroup,
  Box,
  Text,
  Wrap,
  WrapItem,
  Tag,
  TagLabel,
  Link as ChakraLink,
  FormControl,
  FormLabel,
  Select,
} from "@chakra-ui/react";

import { Link } from "react-router-dom";
import { ExternalLinkIcon } from "@chakra-ui/icons";
import moment from "moment";

import { IconJobAssignee } from "../../../../../assets/icons/jobs/IconJobAssignee";
import { IconJobJobtype } from "../../../../../assets/icons/jobs/IconJobJobtype";
import { IconJobSubtype } from "../../../../../assets/icons/jobs/IconJobSubtype";
import { IconJobPriority } from "../../../../../assets/icons/jobs/IconJobPriority";
import { IconJobSchedule } from "../../../../../assets/icons/jobs/IconJobSchedule";
import { IconJobDuration } from "../../../../../assets/icons/jobs/IconJobduration";
import IconJobClient from "../../../../../assets/icons/jobs/IconJobClient";
import IconJobAddress from "../../../../../assets/icons/jobs/IconJobAddress";
import IconJobContact from "../../../../../assets/icons/jobs/IconJobContact";
import IconJobTechComments from "../../../../../assets/icons/jobs/IconJobTechComments";
import IconJobStatus from "../../../../../assets/icons/jobs/IconJobStatus";
import { format } from "date-fns";

import { IJob } from "../../../../../interfaces/IJob";
import JobRowSetting from "../../JobRowSetting";
import { EJobStatus } from "../../../../../enums/EJobStatus";
import useJobMutation from "../../../../../hooks/Jobs/useJobMutation";
import CancelReason from "./CancelJobPopup";
import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import ResolveJobPopup from "./ResolveJobPopup";
import AssignJobPopup from "./AssignJobPopup";
import ReopenJobPopup from "./ReopenJobPopup";
import ReAssignJobPopup from "./ReAssignJobPopup";
import CloseJobPopup from "./CloseJobPopup";
import { formatDateToIrishDate } from "../../../../../utilities/formatDateToIrishDate";
import LinkedJobs from "../../../CreateJob/Tabs/LinkedJobs/LinkedJobs";
import { IJobClosingDelay } from "../../../../../interfaces/IJobClosingDelay";
interface Props {
  job: IJob;
}
const JobDetails = ({ job }: Props) => {
  //reopen job
  const reopenJobModal = useDisclosure();
  //assignEngineer popup
  const assignEngineerModal = useDisclosure();
  //reassign job
  const reAssignJobModal = useDisclosure();
  //resolve job
  const resolveJobModal = useDisclosure();

  //close job
  const closeJobModal = useDisclosure();

  //cancel reason popup
  const cancelReasonModal = useDisclosure();

  // Editing enablement and implementations
  const [isEditingMode, setIsEditingMode] = useState<boolean>(false);

  const toggleEditingMode = () => {
    setIsEditingMode((prev) => !prev);
  };

  //const [isEditingDescription, setIsEditingDescription] = useState(false);
  const [description, setDescription] = useState(job?.description);
  const [client, setClient] = useState();
  const [contact, setContact] = useState();
  const [customerPO, setCustomerPO] = useState(job?.customerPO);
  const [jobType, setJobType] = useState();
  const [jobSubType, setJobSubType] = useState();
  const [leadEngineer, setLeadEngineer] = useState();
  const [techComments, setTechComments] = useState();
  const [priority, setPriority] = useState();
  const [status, setStatus] = useState();
  const [scheduleDate, setScheduleDate] = useState();
  const [estimatedDuration, setEstimatedDuration] = useState();
  const [linkedJobExternalIds, setLinkedJobExternalIds] = useState<number[]>(
    () => job.linkedJobExternalIds ?? [],
  );
  const [jobClosingDelayId, setJobClosingDelayId] = useState<number | null>(
    job.jobClosingDelayId ?? null,
  );

  const [closingDelays, setClosingDelays] = useState<IJobClosingDelay[]>([]);
  useEffect(() => {
    setLinkedJobExternalIds(job.linkedJobExternalIds ?? []);
  }, [job.id, job.linkedJobExternalIds]);

  useEffect(() => {
    setJobClosingDelayId(job.jobClosingDelayId ?? null);
  }, [job.id, job.jobClosingDelayId]);

  useEffect(() => {
    if (job.jobStatus?.id !== EJobStatus.RESOLVED) return;

    const loadClosingDelays = async () => {
      try {
        const response = await fetch(
          `/api/JobClosingDelay?isActive=true&companyId=${job.companyId}`,
        );

        if (!response.ok) {
          throw new Error("Failed to load closing delays");
        }

        const result = await response.json();

        setClosingDelays(result.data ?? []);
      } catch (error) {
        console.error("Error loading closing delays:", error);
      }
    };

    loadClosingDelays();
  }, [job.jobStatus?.id, job.companyId]);
  const jobMutation = useJobMutation(
    () => setIsEditingMode(!isEditingMode),
    true,
  );

  const handleUpdateJob = async () => {
    const jobToUpdate: IJob = {
      ...job,
      clientId: client ?? job?.client?.id,
      jobTypeId: jobType ?? job?.jobType?.id,
      jobSubTypeId: jobSubType ?? job.jobSubType?.id,
      techComments: techComments ?? job?.techComments,
      jobPriorityId: priority ?? job?.jobPriority?.id,
      scheduleDateEnd: scheduleDate ?? job?.scheduleDateEnd,
      estimatedDuration: estimatedDuration ?? job?.estimatedDuration,
      contactId: contact ?? job?.contact?.id,
      linkedJobExternalIds: linkedJobExternalIds,
      jobClosingDelayId: jobClosingDelayId,
      customerPO: customerPO ?? job?.customerPO,
    };
    await jobMutation.mutateAsync(jobToUpdate);
  };

  const isMobile = useBreakpointValue({ base: true, md: false });

  const [selectedClientId, setSelectedClientId] = useState<number>(
    job?.client?.id,
  );
  return (
    <>
      <Flex direction={"column"} mt={5}>
        <Grid
          templateColumns={{
            base: "repeat(1, 1fr)",
            lg: "repeat(2, 1fr)",
          }}
          gap={5}
          mb={10}
        >
          <GridItem>
            <VStack spacing={5}>
              <JobRowSetting
                icon={<IconJobClient />}
                label="Client"
                value={job?.client?.name ?? "-"}
                identifyer={job?.client?.id}
                additionalIdentifyer={selectedClientId}
                editingMode={isEditingMode}
                onChange={setClient}
                onChangeClient={setSelectedClientId}
              />

              <JobRowSetting
                icon={<IconJobJobtype />}
                label="Job type"
                identifyer={job?.jobType?.id}
                additionalIdentifyer={selectedClientId}
                value={job?.jobType?.name ?? "-"}
                editingMode={isEditingMode}
                onChange={setJobType}
              />
              <JobRowSetting
                icon={<IconJobSubtype />}
                label="Subtype"
                value={job?.jobSubType?.name ?? "-"}
                identifyer={job?.jobSubType?.id}
                additionalIdentifyer={selectedClientId}
                editingMode={isEditingMode}
                onChange={setJobSubType}
              />
              <JobRowSetting
                icon={<IconJobAddress />}
                label="Address"
                value={
                  [job?.client?.addressLine1, job?.client?.addressLine2]
                    .filter(Boolean)
                    .join(", ") || "-"
                }
                editingMode={false}
              />
              <JobRowSetting
                icon={<IconJobContact />}
                label="Contact"
                value={
                  (job?.contact?.name ? job?.contact?.name + " || " : "") +
                  (job?.contact?.phone ? job?.contact?.phone + " || " : "") +
                  (job?.contact?.email ? job?.contact?.email : "-")
                }
                identifyer={job?.contact?.id}
                additionalIdentifyer={selectedClientId}
                onChange={setContact}
                editingMode={isEditingMode}
              />
              {job?.jobStatus?.id === EJobStatus.RESOLVED && (
                <JobRowSetting
                  icon={<IconJobStatus />}
                  label="Job Closing Delay"
                  value={job?.jobClosingDelay?.reason ?? "-"}
                  identifyer={job?.jobClosingDelayId}
                  additionalIdentifyer={job?.companyId}
                  editingMode={isEditingMode}
                  onChange={setJobClosingDelayId}
                />
              )}

              <JobRowSetting
                icon={<IconJobStatus />}
                label="Customer PO"
                value={job?.customerPO ?? "-"}
                identifyer={job?.customerPO}
                additionalIdentifyer={selectedClientId}
                editingMode={isEditingMode}
                onChange={setCustomerPO}
              />
            </VStack>
          </GridItem>
          <GridItem>
            <VStack spacing={5}>
              <JobRowSetting
                icon={<IconJobAssignee />}
                label="Lead Engineer"
                value={
                  job?.leadEngineer
                    ? job?.leadEngineer?.firstName +
                      " " +
                      job?.leadEngineer?.lastName
                    : "-"
                }
                identifyer={job?.leadEngineerId}
                additionalIdentifyer={selectedClientId}
                editingMode={false}
                onChange={setLeadEngineer}
              />
              <JobRowSetting
                icon={<IconJobTechComments />}
                label="Tech Comments"
                value={
                  job?.techComments == "undefined" ? "-" : job?.techComments
                }
                identifyer={job?.techComments}
                additionalIdentifyer={selectedClientId}
                editingMode={isEditingMode}
                onChange={setTechComments}
              />

              <JobRowSetting
                label="Priority"
                icon={<IconJobPriority />}
                value={job?.jobPriority?.priority ?? "-"}
                identifyer={job?.jobPriority?.id}
                additionalIdentifyer={selectedClientId}
                editingMode={isEditingMode}
                onChange={setPriority}
              />

              <JobRowSetting
                label="Status"
                icon={<IconJobStatus />}
                value={job?.jobStatus?.status ?? "-"}
                identifyer={job?.jobStatusId}
                editingMode={false}
                onChange={setStatus}
              />
              <JobRowSetting
                icon={<IconJobSchedule />}
                label="Schedule date"
                value={
                  job?.scheduleDateEnd
                    ? formatDateToIrishDate(job?.scheduleDateEnd.toString())
                    : "-"
                }
                identifyer={job?.scheduleDateEnd}
                additionalIdentifyer={selectedClientId}
                editingMode={isEditingMode}
                onChange={setScheduleDate}
              />
              <JobRowSetting
                label="Est. duration"
                icon={<IconJobDuration />}
                value={job?.estimatedDuration ?? 0}
                identifyer={job?.estimatedDuration}
                additionalIdentifyer={selectedClientId}
                editingMode={isEditingMode}
                onChange={setEstimatedDuration}
              />
            </VStack>
          </GridItem>

          <GridItem colSpan={{ base: 1, lg: 2 }}>
            <Box borderTopWidth="1px" pt={4}>
              <Text fontWeight="semibold" mb={3}>
                Linked Jobs
              </Text>

              {isEditingMode ? (
                <LinkedJobs
                  linkedJobExternalIds={linkedJobExternalIds}
                  onChange={setLinkedJobExternalIds}
                />
              ) : job.linkedJobs?.length ? (
                <Wrap spacing={2}>
                  {job.linkedJobs.map((linkedJob) => (
                    <WrapItem key={linkedJob.id}>
                      <ChakraLink
                        href={`/jobs/${linkedJob.id}`}
                        isExternal
                        _hover={{ textDecoration: "none" }}
                      >
                        <Tag
                          size="lg"
                          colorScheme="Primary"
                          borderRadius="md"
                          cursor="pointer"
                        >
                          <TagLabel>Job #{linkedJob.externalId}</TagLabel>
                          <ExternalLinkIcon ml={2} />
                        </Tag>
                      </ChakraLink>
                    </WrapItem>
                  ))}
                </Wrap>
              ) : (
                <Text color="gray.500" fontSize="sm">
                  No linked jobs.
                </Text>
              )}
            </Box>
          </GridItem>
        </Grid>

        <Flex
          gap={2}
          mt={{
            base: 10,
            md: 5,
          }}
          justifyContent={"flex-start"}
          flexWrap={isMobile ? "wrap" : "nowrap"}
        >
          {isEditingMode && (
            <ButtonGroup isAttached>
              <Button
                colorScheme="red"
                borderColor={"red"}
                color={"red"}
                size={"md"}
                variant={"outline"}
                onClick={() => {
                  setLinkedJobExternalIds(job.linkedJobExternalIds ?? []);
                  setJobClosingDelayId(job.jobClosingDelayId ?? null);
                  toggleEditingMode();
                }}
                isLoading={jobMutation.isLoading}
                loadingText="Updating ..."
              >
                Cancel Editing
              </Button>
              <Button
                size={"md"}
                variant={"outline"}
                onClick={handleUpdateJob}
                isLoading={jobMutation.isLoading}
                loadingText="Updating ..."
              >
                Save Changes
              </Button>
            </ButtonGroup>
          )}
          {job?.jobStatus?.id !== EJobStatus.CANCELLED &&
            job?.jobStatus?.id !== EJobStatus.CLOSED &&
            !isEditingMode && (
              // <Link to={`/jobs/edit/${job?.id}`}>
              <Button
                size={"md"}
                variant={"outline"}
                onClick={toggleEditingMode}
              >
                Edit Job
              </Button>
              // </Link>
            )}
          {job?.jobStatus?.id == EJobStatus.RESOLVED && (
            <Button
              size={"md"}
              variant={"outline"}
              onClick={closeJobModal.onOpen}
            >
              Close Job
            </Button>
          )}

          {job?.jobStatus?.id !== EJobStatus.ASSIGNED &&
            job?.leadEngineerId !== null &&
            job?.jobStatus?.id !== EJobStatus.OPEN &&
            job?.jobStatus?.id !== EJobStatus.PENDING && (
              <Button
                size={"md"}
                variant={"outline"}
                onClick={reAssignJobModal.onOpen}
              >
                Reassign Job
              </Button>
            )}
          {job?.jobStatus?.id !== EJobStatus.RESOLVED &&
            job?.jobStatus?.id !== EJobStatus.CLOSED &&
            job?.jobStatus?.id !== EJobStatus.PENDING &&
            job?.jobStatus?.id !== EJobStatus.CANCELLED && (
              <Button
                size={"md"}
                variant={"outline"}
                onClick={resolveJobModal.onOpen}
              >
                Resolve Job
              </Button>
            )}

          {(job?.jobStatus?.id == EJobStatus.OPEN ||
            job?.jobStatus?.id == EJobStatus.ASSIGNED) && (
            <Button
              size={"md"}
              variant={"outline"}
              onClick={assignEngineerModal.onOpen}
            >
              Assign
            </Button>
          )}

          {job?.jobStatus?.id !== EJobStatus.ASSIGNED &&
            job?.jobStatus?.id !== EJobStatus.CLOSED &&
            job?.jobStatus?.id !== EJobStatus.PENDING &&
            job?.jobStatus?.id !== EJobStatus.CANCELLED && (
              <Button
                size={"md"}
                variant={"outline"}
                onClick={cancelReasonModal.onOpen}
              >
                Cancel Job
              </Button>
            )}

          {job?.jobStatus?.id !== EJobStatus.PENDING &&
            job?.jobStatus?.id !== EJobStatus.OPEN && (
              <Button
                size={"md"}
                variant={"outline"}
                onClick={reopenJobModal.onOpen}
              >
                Reopen Job
              </Button>
            )}
          {/* )} */}

          {job?.jobStatus?.id !== EJobStatus.OPEN &&
            job?.jobStatus?.id !== EJobStatus.PENDING &&
            job?.jobStatus?.id !== EJobStatus.CANCELLED && (
              <Link to={`/jobs/${job?.id}/workDocket`}>
                <Button size={"md"} variant={"outline"}>
                  Work Docket
                </Button>
              </Link>
            )}

          {job?.jobStatus?.id !== EJobStatus.ASSIGNED &&
            job?.jobStatus?.id !== EJobStatus.OPEN &&
            job?.jobStatus?.id !== EJobStatus.PENDING &&
            job?.jobStatus?.id !== EJobStatus.CANCELLED && (
              <Link to={`/jobs/${job?.id}/serviceReport`}>
                <Button size={"md"} variant={"outline"}>
                  Service Report
                </Button>
              </Link>
            )}
        </Flex>
      </Flex>

      {/* Reopen Job popup */}

      <Modal isOpen={reopenJobModal.isOpen} onClose={reopenJobModal.onClose}>
        <ReopenJobPopup
          job={job || undefined}
          reopenJobModal={reopenJobModal}
        />
      </Modal>
      {/* Assign Job Popup */}
      <Modal
        isOpen={assignEngineerModal.isOpen}
        onClose={assignEngineerModal.onClose}
      >
        <AssignJobPopup
          job={job || undefined}
          assignEngineerModal={assignEngineerModal}
        />
      </Modal>

      {/* Reassign Job popup */}

      <Modal
        isOpen={reAssignJobModal.isOpen}
        onClose={reAssignJobModal.onClose}
      >
        <ReAssignJobPopup
          job={job || undefined}
          reAssignJobModal={reAssignJobModal}
        />
      </Modal>
      <Modal isOpen={resolveJobModal.isOpen} onClose={resolveJobModal.onClose}>
        <ResolveJobPopup
          job={job || undefined}
          resolveJobModal={resolveJobModal}
        />
      </Modal>

      <Modal isOpen={closeJobModal.isOpen} onClose={closeJobModal.onClose}>
        <CloseJobPopup job={job || undefined} closeJobModal={closeJobModal} />
      </Modal>
      {/* Cancel Job popup */}
      <Modal
        isOpen={cancelReasonModal.isOpen}
        onClose={cancelReasonModal.onClose}
      >
        <CancelReason
          jobId={job.id || undefined}
          externalId={job.externalId || undefined}
          cancelReasonModal={cancelReasonModal}
        />
      </Modal>
    </>
  );
};

export default JobDetails;
