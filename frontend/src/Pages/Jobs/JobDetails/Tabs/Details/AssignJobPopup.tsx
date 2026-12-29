import { useEffect, useRef, useState } from "react";
import {
  Flex,
  Button,
  ModalOverlay,
  ModalContent,
  ModalCloseButton,
  ModalBody,
  FormControl,
  ModalFooter,
  Input,
  FormLabel,
  HStack,
  Spacer,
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
import { Select } from "chakra-react-select";
import useEngineer from "../../../../../hooks/Settings/User/useEngineer";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { IoCalendarOutline } from "react-icons/io5";
import { format, parse } from "date-fns";
import { formatDateToIrishDate } from "../../../../../utilities/formatDateToIrishDate";
import moment from "moment";

interface AssignJobsProps {
  job: IJob | undefined;
  assignEngineerModal: any;
}

const AssignJobPopup = ({ job, assignEngineerModal }: AssignJobsProps) => {
  // Notification Query
  const notificationQuery = useCreateNotification();
  // Job Action
  const jobActionQuery = useCreateJobAction(job?.id);
  const { user } = useAuthStore();
  const jobStatusMutation = useJobStatusMutation();

  // Get engineers list
  const { data: engineersList } = useEngineer(true);

  // Set default Lead Engineer from job object
  const [selectedLeadEngineerId, setSelectedLeadEngineerId] = useState<
    number | null
  >(job?.leadEngineer?.id || null);

  // Set default Assistant Engineers from job object
  const [selectedAssistantEngineerIds, setSelectedAssistantEngineerIds] =
    useState<number[]>(
      job?.jobSessions
        ?.filter(
          (session) =>
            session.engineerAssignedId !== job?.leadEngineer?.id &&
            session.isActive,
        ) // Exclude Lead Engineer
        ?.map((session) => session.engineerAssignedId) || [], // Get assigned assistant engineers
    );

  const [scheduleDate, setScheduleDate] = useState<string>(
    job?.scheduleDateEnd,
  );
  const datePickerRef = useRef<any>();

  // **Update Assistant Engineers when Lead Engineer Changes**
  useEffect(() => {
    setSelectedAssistantEngineerIds((prev) =>
      prev.filter((engId) => engId !== selectedLeadEngineerId),
    );
  }, [selectedLeadEngineerId]);

  // **Handle Lead Engineer Change**
  const handleLeadEngineerChange = (selectedEngineer) => {
    if (selectedEngineer) {
      setSelectedLeadEngineerId(selectedEngineer.value);
    } else {
      setSelectedLeadEngineerId(null);
    }
  };

  // **Handle Assistant Engineers Change**
  const handleAssistantEngineerChange = (selectedEngineers) => {
    setSelectedAssistantEngineerIds(
      selectedEngineers.map((engineer) => engineer.value),
    );
  };

  // Options for lead engineer dropdown
  const leadEngineerOptions = engineersList?.map((engineer) => ({
    label: `${engineer.firstName} ${engineer.lastName}`,
    value: engineer.id,
  }));

  // Options for assistant engineers dropdown (excluding selected lead)
  const assistantEngineerOptions = engineersList
    ?.filter((engineer) => engineer.id !== selectedLeadEngineerId)
    .map((engineer) => ({
      label: `${engineer.firstName} ${engineer.lastName}`,
      value: engineer.id,
    }));

  const handleAssignEngineer = async () => {
    // Use existing lead engineer if not changed
    const leadEngineerToSend = selectedLeadEngineerId ?? job?.leadEngineer?.id;

    // If assistants are manually removed, send an empty array instead of fallback
    let assistantEngineersToSend =
      selectedAssistantEngineerIds.length > 0
        ? selectedAssistantEngineerIds
        : [];

    // **Filter out null or undefined values**
    assistantEngineersToSend = assistantEngineersToSend.filter(
      (id) => id !== null && id !== undefined,
    );

    await jobStatusMutation.mutateAsync({
      jobId: job?.id,
      scheduleDate: scheduleDate || null,
      status: EJobStatus.ASSIGNED.toString(),
      leadEngineerId: leadEngineerToSend,
      assistantEngineersIds: assistantEngineersToSend, // Now correctly sends an empty list if none are selected
      id: EJobStatus.ASSIGNED,
    });

    assignEngineerModal.onClose();

    // Log job action
    const jobAction: IJobAction = {
      source: "Admin",
      actionDate: new Date(),
      comments: `${EJobActionComments.ASSIGNED} to ${
        engineersList?.find((e) => e.id === leadEngineerToSend)?.firstName
      } ${engineersList?.find((e) => e.id === leadEngineerToSend)?.lastName}`,
      jobActionTypeId: EJobActionType.Assigned,
      createdByUserId: user?.id,
      jobId: job?.id,
    };
    await jobActionQuery.mutateAsync(jobAction);

    // Send notification
    const notification: INotification = {
      message: `${ENotification.JOBASSIGN} ${job?.externalId} to Eng. ${
        engineersList?.find((e) => e.id === leadEngineerToSend)?.firstName
      } ${engineersList?.find((e) => e.id === leadEngineerToSend)?.lastName}`,
      createdByUserId: user?.id,
      companyId: user?.companyId,
    };
    notificationQuery.mutateAsync(notification);
  };

  return (
    <Flex direction={"column"} alignItems="center" mx="auto" px="5">
      <ModalOverlay />
      <ModalContent height={"auto"}>
        <ModalCloseButton />
        <ModalBody>
          <FormControl pb={5} w={"sm"} mt={10}>
            <FormLabel>Lead Engineer</FormLabel>
            <Select
              defaultValue={
                job?.leadEngineer
                  ? {
                      label: `${job.leadEngineer.firstName} ${job.leadEngineer.lastName}`,
                      value: job.leadEngineer.id,
                    }
                  : null
              }
              useBasicStyles
              placeholder="Select Engineer"
              options={leadEngineerOptions}
              onChange={handleLeadEngineerChange}
            />
          </FormControl>

          {/* Assistant Engineers */}
          <FormControl pb={5} w={"sm"} mt={5}>
            <FormLabel>Assistant Engineers</FormLabel>
            <Select
              useBasicStyles
              placeholder="Select Engineer(s)"
              isMulti
              colorScheme="Primary"
              options={assistantEngineerOptions}
              onChange={handleAssistantEngineerChange}
              defaultValue={assistantEngineerOptions?.filter(
                (option) =>
                  job?.jobSessions
                    ?.filter(
                      (session) =>
                        session.engineerAssignedId !== job?.leadEngineer?.id &&
                        session.isActive,
                    ) // Exclude Lead Engineer
                    ?.map((session) => session.engineerAssignedId) // Get assistant engineer IDs
                    ?.includes(option.value), // Check if engineer is in assistant list
              )}
            />
          </FormControl>

          {/* Schedule Date */}

          <FormControl pb={5} w={"sm"} mt={5}>
            <FormLabel>Schedule Date</FormLabel>

            <HStack
              spacing={0}
              border="1px"
              borderColor="gray.200"
              borderRadius="6"
              pl={2}
              pr={3}
              onClick={() => datePickerRef.current.setFocus()}
            >
              <DatePicker
                ref={datePickerRef}
                selected={
                  !scheduleDate
                    ? null
                    : typeof scheduleDate === "string"
                      ? parse(
                          formatDateToIrishDate(scheduleDate),
                          "dd/MM/yyyy HH:mm",
                          new Date(),
                        )
                      : scheduleDate
                }
                onChange={(date: any) => {
                  setScheduleDate(
                    moment
                      .tz(
                        moment(date).format("YYYY-MM-DDTHH:mm:ss"),
                        "Europe/Dublin",
                      )
                      .toISOString(),
                  );
                }}
                showTimeSelect
                dateFormat="dd/MM/yyyy HH:mm"
                timeFormat="HH:mm"
                timeIntervals={15}
                placeholderText="Select Date"
                className="custom-datepicker"
                onKeyDown={(e) => e.preventDefault()}
                customInput={
                  <Input
                    placeholder="Select Date"
                    padding="10px"
                    border={"none"}
                    fontSize={"md"}
                    readOnly
                    autoComplete="off"
                    _focus={{ border: "none", boxShadow: "none" }}
                  />
                }
              />
              <Spacer />
              <IoCalendarOutline size={20} color="teal" />
            </HStack>
            {/* <Input
              type="datetime-local"
              className="FormControl"
              placeholder="Select Schedule Date"
              min="2000-01-01T00:00"
              max="2030-12-31T23:59"
              defaultValue={scheduleDate}
              onChange={(e) => setScheduleDate(e.target.value)}
            /> */}
          </FormControl>
        </ModalBody>

        <ModalFooter>
          <Button
            bg={"#1396ab"}
            mr={3}
            onClick={handleAssignEngineer}
            isLoading={
              jobActionQuery.isLoading ||
              jobStatusMutation.isLoading ||
              notificationQuery.isLoading
            }
          >
            Save
          </Button>
        </ModalFooter>
      </ModalContent>
    </Flex>
  );
};

export default AssignJobPopup;
