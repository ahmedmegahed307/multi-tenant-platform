import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalFooter,
  Text,
  ModalBody,
  ModalCloseButton,
  Button,
  FormControl,
  FormLabel,
  Divider,
  HStack,
  Flex,
  VStack,
  Input,
  Textarea,
} from "@chakra-ui/react";
import moment from "moment";
import useCreateJobWithAI from "../../hooks/AI/useCreateJobWithAI";
import { IJob } from "../../interfaces/IJob";
import useAuthStore from "../../store/AuthStore";
import { useEffect, useState } from "react";
import useJobCreationData from "../../hooks/DataCreation/useJobCreationData";
import { JobCreationData } from "../../interfaces/IJobCreationData";
import { Select } from "chakra-react-select";
import IsLoading from "../GeneralComponents/IsLoading";
import IsError from "../GeneralComponents/IsError";
import { useWatch } from "react-hook-form";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  jobInfoFromBackend: any;
}

function CheckJobInfoPopUp({ isOpen, onClose, jobInfoFromBackend }: Props) {
  const {
    data: jobCreationData,
    isLoading,
    isError,
  } = useJobCreationData() as {
    data: JobCreationData;
    isLoading: boolean;
    isError: boolean;
  };
  const { user } = useAuthStore();
  const jobCreationQuery = useCreateJobWithAI();

  const [isDisableSubmit, setIsDisableSubmit] = useState<boolean>(false);
  const [jobToCreate, setJobToCreate] = useState<IJob>({
    companyId: user?.companyId,
    createdByUserId: user?.id,
    clientId: jobInfoFromBackend?.clientId,
    siteId: jobInfoFromBackend?.siteId,
    jobTypeId: jobInfoFromBackend?.jobTypeId,
    jobSubTypeId: jobInfoFromBackend?.jobSubTypeId,
    leadEngineerId: jobInfoFromBackend?.engineerId,
    scheduleDateEnd: moment(jobInfoFromBackend?.jobDate).format(
      "yyyy-MM-DDTHH:mm",
    ),
    description: jobInfoFromBackend?.description,
  });

  const handleConfirmAndLog = () => {
    const jobToCreateWithAI: IJob = {
      ...jobToCreate,
      jobStatusId: jobToCreate?.leadEngineerId ? 2 : 1,
      jobPriorityId: 1,

      jobIssues: [
        {
          jobIssuePriority: "Low",
          assetId: 0,
          jobId: 0,
          jobSessionId: 0,
          resolved: false,
          createdOn: "admin",
          description: jobToCreate.description,
        },
      ],
    };

    jobCreationQuery.mutateAsync(jobToCreateWithAI);
  };

  useEffect(() => {
    if (jobCreationData && jobInfoFromBackend) {
      const validClient = jobCreationData.clients.find(
        (c) => c.id === jobInfoFromBackend.clientId,
      );

      const validSubType = jobCreationData.jobSubTypes.find(
        (s) => s.id === jobInfoFromBackend.jobSubTypeId,
      );
      const validJobType = jobCreationData.jobTypes.find(
        (j) => j.id === jobInfoFromBackend.jobTypeId,
      );
      const validEngineer = jobCreationData.engineers.find(
        (e) => e.id === jobInfoFromBackend.leadEngineerId,
      );

      setJobToCreate((prev) => ({
        ...prev,
        clientId: validClient?.id ?? jobCreationData.clients[0]?.id,

        jobSubTypeId:
          validSubType?.id ??
          jobCreationData.jobSubTypes.find(
            (s) =>
              s.jobTypeId ===
              (validJobType?.id ?? jobCreationData.jobTypes[0]?.id),
          )?.id,

        jobTypeId: validJobType?.id ?? jobCreationData.jobTypes[0]?.id,
        leadEngineerId: validEngineer?.id ?? jobCreationData.engineers[0]?.id,
      }));
    }
  }, [jobCreationData, jobInfoFromBackend]);
  useEffect(() => {
    if (jobToCreate?.clientId && jobToCreate?.jobTypeId) {
      setIsDisableSubmit(false);
    } else {
      setIsDisableSubmit(true);
    }
  }, [jobToCreate]);
  if (isLoading) {
    return <IsLoading />;
  }
  if (isError) {
    return <IsError />;
  }
  return (
    <>
      <Modal isCentered isOpen={isOpen} onClose={onClose} size={"3xl"}>
        <ModalOverlay
          bg="blackAlpha.500"
          // backdropFilter="blur(0px) hue-rotate(0deg)"
        />

        <ModalContent>
          <ModalHeader>Log Job Confirmation</ModalHeader>
          <Divider />
          <ModalCloseButton />

          <ModalBody mb={4}>
            <HStack w={"full"} spacing={12} mt={4}>
              <FormControl>
                <FormLabel color={"Neutral.500"} fontWeight={"normal"} mb={-1}>
                  Client <span style={{ color: "red" }}>*</span>
                </FormLabel>

                <Select
                  variant="unstyled"
                  styles={{
                    control: (provided) => ({
                      ...provided,
                      border: 0,
                      outline: "1px solid white",
                    }),
                  }}
                  onChange={(event) =>
                    setJobToCreate({
                      ...jobToCreate,
                      clientId: event.value,
                      siteId: undefined,
                    })
                  }
                  // defaultValue={
                  //   jobInfoFromBackend?.clientId && {
                  //     label: jobInfoFromBackend?.clientName,
                  //     value: jobInfoFromBackend?.clientId,
                  //   }
                  // }
                  value={
                    jobToCreate.clientId
                      ? {
                          label:
                            jobCreationData?.clients.find(
                              (c) => c.id === jobToCreate.clientId,
                            )?.name || "",
                          value: jobToCreate.clientId,
                        }
                      : null
                  }
                  useBasicStyles
                  placeholder="Select Client"
                  selectedOptionColorScheme="Primary"
                  options={
                    jobCreationData?.clients?.map((client) => {
                      return {
                        label: client.name,
                        value: client.id,
                      };
                    }) || []
                  }
                />

                <VStack align={"start"} spacing={0}>
                  <Divider
                    style={{
                      marginLeft: "2px",
                      borderWidth: "1px",
                      width: "98%",
                      borderColor:
                        jobInfoFromBackend?.clientName === "NOTENTERED"
                          ? "darkdarkorange"
                          : jobCreationData?.clients?.find(
                                (client) =>
                                  client.id === jobInfoFromBackend?.clientId,
                              )
                            ? "#0C9D61"
                            : "#EC2D30",
                    }}
                  />
                  {jobInfoFromBackend?.clientName !== "NOTENTERED" &&
                    !jobCreationData?.clients?.find(
                      (client) => client.id === jobInfoFromBackend?.clientId,
                    ) && (
                      <Text color={"#EC2D30"} fontSize={"sm"} mb={-4}>
                        We couldn’t define client name '
                        {jobInfoFromBackend?.clientName}'
                      </Text>
                    )}
                </VStack>
              </FormControl>
            </HStack>
            <HStack mt={12} spacing={12}>
              <FormControl>
                <FormLabel color={"Neutral.500"} fontWeight={"normal"} mb={-1}>
                  JobType <span style={{ color: "red" }}>*</span>
                </FormLabel>

                <Select
                  variant="unstyled"
                  onChange={(event) =>
                    setJobToCreate({
                      ...jobToCreate,
                      jobTypeId: event.value,
                    })
                  }
                  value={
                    jobCreationData?.jobTypes.find(
                      (j) => j.id === jobToCreate.jobTypeId,
                    )
                      ? {
                          label: jobCreationData.jobTypes.find(
                            (j) => j.id === jobToCreate.jobTypeId,
                          )?.name,
                          value: jobToCreate.jobTypeId,
                        }
                      : null
                  }
                  useBasicStyles
                  placeholder="Select Jobtype"
                  selectedOptionColorScheme="Primary"
                  options={
                    jobCreationData?.jobTypes?.map((jobtype) => {
                      return {
                        label: jobtype.name,
                        value: jobtype.id,
                      };
                    }) || []
                  }
                />

                <VStack align={"start"} spacing={0}>
                  <Divider
                    style={{
                      marginLeft: "2px",
                      borderWidth: "1px",
                      width: "98%",
                      borderColor:
                        jobInfoFromBackend?.jobTypeName === "NOTENTERED"
                          ? "darkorange"
                          : jobCreationData?.jobTypes?.find(
                                (jobType) =>
                                  jobType.id === jobInfoFromBackend?.jobTypeId,
                              )
                            ? "#0C9D61"
                            : "red",
                    }}
                  />
                  {jobInfoFromBackend?.jobTypeName !== "NOTENTERED" &&
                    !jobCreationData?.jobTypes?.find(
                      (jobType) => jobType.id === jobInfoFromBackend?.jobTypeId,
                    ) && (
                      <Text color={"#EB5046"} fontSize={"sm"} mb={-4}>
                        We couldn’t define jobtype name '
                        {jobInfoFromBackend?.jobTypeName}'
                      </Text>
                    )}
                </VStack>
              </FormControl>

              <FormControl>
                <FormLabel color={"Neutral.500"} fontWeight={"normal"} mb={-1}>
                  Job SubType
                </FormLabel>

                <Select
                  variant="unstyled"
                  onChange={(event) =>
                    setJobToCreate({
                      ...jobToCreate,
                      jobSubTypeId: event.value,
                    })
                  }
                  // defaultValue={
                  //   jobInfoFromBackend?.jobSubTypeId && {
                  //     label: jobInfoFromBackend?.jobSubTypeName,
                  //     value: jobInfoFromBackend?.jobSubTypeId,
                  //   }
                  // }
                  value={
                    jobToCreate.jobSubTypeId
                      ? {
                          label:
                            jobCreationData?.jobSubTypes.find(
                              (s) => s.id === jobToCreate.jobSubTypeId,
                            )?.name || "",
                          value: jobToCreate.jobSubTypeId,
                        }
                      : null
                  }
                  useBasicStyles
                  placeholder="Select Job Subtype"
                  selectedOptionColorScheme="Primary"
                  options={
                    jobCreationData?.jobSubTypes
                      ?.filter((s) => s.jobTypeId == jobToCreate.jobTypeId)
                      .map((subtype) => {
                        return {
                          label: subtype.name,
                          value: subtype.id,
                        };
                      }) || []
                  }
                />

                <VStack align={"start"} spacing={0}>
                  <Divider
                    style={{
                      marginLeft: "2px",
                      borderWidth: "1px",
                      width: "98%",
                      borderColor:
                        jobInfoFromBackend?.jobSubTypeName === "NOTENTERED"
                          ? "darkorange"
                          : jobCreationData?.jobSubTypes?.find(
                                (subtype) =>
                                  subtype.id ===
                                  jobInfoFromBackend?.jobSubTypeId,
                              )
                            ? "#0C9D61"
                            : "red",
                    }}
                  />
                  {jobInfoFromBackend?.jobSubTypeName !== "NOTENTERED" &&
                    !jobCreationData?.jobSubTypes?.find(
                      (subtype) =>
                        subtype.id === jobInfoFromBackend?.jobSubTypeId,
                    ) && (
                      <Text color={"#EB5046"} fontSize={"sm"} mb={-4}>
                        We couldn’t define subtype name '
                        {jobInfoFromBackend?.jobSubTypeName}'
                      </Text>
                    )}
                </VStack>
              </FormControl>
            </HStack>
            <HStack mt={12} spacing={12}>
              <FormControl>
                <FormLabel color={"Neutral.500"} fontWeight={"normal"} mb={-1}>
                  Lead Engineer
                </FormLabel>

                <Select
                  variant="unstyled"
                  onChange={(event) =>
                    setJobToCreate({
                      ...jobToCreate,
                      leadEngineerId: event.value,
                    })
                  }
                  value={
                    jobCreationData?.engineers.find(
                      (j) => j.id === jobToCreate.leadEngineerId,
                    )
                      ? {
                          label: jobCreationData.engineers.find(
                            (j) => j.id === jobToCreate.leadEngineerId,
                          )?.fullName,
                          value: jobToCreate.leadEngineerId,
                        }
                      : null
                  }
                  useBasicStyles
                  placeholder="Select Engineer"
                  selectedOptionColorScheme="Primary"
                  options={
                    jobCreationData?.engineers?.map((engineer) => {
                      return {
                        label: engineer?.firstName + " " + engineer?.lastName,
                        value: engineer.id,
                      };
                    }) || []
                  }
                />

                <VStack align={"start"} spacing={0}>
                  <Divider
                    style={{
                      marginLeft: "2px",
                      borderWidth: "1px",
                      width: "98%",
                      borderColor:
                        jobInfoFromBackend?.engineerName === "NOTENTERED"
                          ? "darkorange"
                          : jobCreationData?.engineers?.find(
                                (engineer) =>
                                  engineer.id ===
                                  jobInfoFromBackend?.leadEngineerId,
                              )
                            ? "#0C9D61"
                            : "red",
                    }}
                  />
                  {jobInfoFromBackend?.engineerName !== "NOTENTERED" &&
                    !jobCreationData?.engineers?.find(
                      (engineer) =>
                        engineer.id === jobInfoFromBackend?.leadEngineerId,
                    ) && (
                      <Text color={"#EB5046"} fontSize={"sm"} mb={-4}>
                        We couldn’t define engineer name '
                        {jobInfoFromBackend?.engineerName}'
                      </Text>
                    )}
                </VStack>
              </FormControl>

              <FormControl>
                <FormLabel color={"Neutral.500"} fontWeight={"normal"} mb={-1}>
                  Schedule Date
                </FormLabel>

                <Input
                  variant="flushed"
                  onChange={(event) =>
                    setJobToCreate({
                      ...jobToCreate,
                      scheduleDateEnd: event.target.value,
                    })
                  }
                  defaultValue={moment(jobInfoFromBackend?.jobDate).format(
                    "yyyy-MM-DDTHH:mm",
                  )}
                  placeholder="Select Date and Time"
                  size="md"
                  type="datetime-local"
                />
              </FormControl>
            </HStack>
            <FormControl mt={12} mb={20}>
              <FormLabel color={"Neutral.500"} fontWeight={"normal"}>
                Description
              </FormLabel>
              <Textarea
                onChange={(event) =>
                  setJobToCreate({
                    ...jobToCreate,
                    description: event.target.value,
                  })
                }
                defaultValue={jobInfoFromBackend?.description}
                placeholder="Enter Description"
                size="md"
              />
            </FormControl>
          </ModalBody>
          <Divider />
          <ModalFooter>
            <Flex w={"full"} justifyContent="space-between" alignItems="center">
              <Button
                flex="1"
                _hover={{ bg: "#049FA9" }}
                mr={3}
                isDisabled={isDisableSubmit}
                onClick={() => {
                  handleConfirmAndLog();
                  onClose();
                }}
              >
                Confirm & Log
              </Button>
              <Button
                border={"1px solid #E2E2E2"}
                bg={"white"}
                textColor={"#B0B0B0"}
                _hover={{ bg: "#E2E2E2" }}
                flex="1"
                onClick={onClose}
              >
                Cancel
              </Button>
            </Flex>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </>
  );
}

export default CheckJobInfoPopUp;
