import "regenerator-runtime";
import {
  HStack,
  Button,
  Tabs,
  TabList,
  TabPanels,
  TabPanel,
  Tab,
  useDisclosure,
  AlertDialog,
  AlertDialogOverlay,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogBody,
  AlertDialogFooter,
  Icon,
  Card,
  Heading,
  FormControl,
  FormLabel,
  Grid,
  Box,
  Spacer,
  useToast,
  Input,
} from "@chakra-ui/react";

import { SubmitHandler, useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useRef, useState } from "react";
import useJobCreationData from "../../../hooks/DataCreation/useJobCreationData";
import { JobCreationData } from "../../../interfaces/IJobCreationData";
import { IJobIssue } from "../../../interfaces/IJobIssue";
import JobIssuesMain from "./Tabs/JobIssues/JobIssueMain";
import useCreateJob from "../../../hooks/Jobs/useCreateJob";
import { IJob } from "../../../interfaces/IJob";
import useAuthStore from "../../../store/AuthStore";
import Swal from "sweetalert2";
import AssignMain, { AssignTabModel } from "./Tabs/Assign/AssignMain";
import CombinedJobTypeSelect from "../../GeneralComponents/CombinedJobTypeSelect";
import CombinedSiteSelect from "../../GeneralComponents/CombinedSiteSelect";
import CombinedContactSelect from "../../GeneralComponents/CombinedContactSelect";
import Address from "./Address";
import { FaExclamationCircle } from "react-icons/fa";
import { AddIcon } from "@chakra-ui/icons";
import CreateClientContact from "./CreateClientContact";
import { EJoyrideClassNames } from "../../../enums/EJoyrideClassNames";
import LinkedJobs from "./Tabs/LinkedJobs/LinkedJobs";

const schema = z.object({
  clientId: z.string().nonempty({ message: "Client is required" }),
  siteId: z.string().optional(),
  contactId: z.string().optional(),
  jobTypeId: z.string().nonempty({ message: "Job Type is required" }),
  jobSubTypeId: z.string().optional(),
  leadEngineerId: z.string().optional(),
  engineerIds: z.array(z.number()).optional(),
  commentsToTech: z.string().optional(),
  jobPriorityId: z.number().optional(),
  scheduleDate: z.string().optional(),
  customerPO: z.string().optional(),
  estimationDuration: z.string().optional(),
  linkedJobExternalIds: z.array(z.number().int().positive()).default([]),
  jobIssues: z
    .array(
      z.object({
        id: z.number().optional(),
        assetIds: z.array(z.number().int().positive()).default([]),
        description: z.string().optional(),
        jobIssuePriority: z.string().optional(),
      }),
    )
    .optional(),
});

export type JobValidation = z.infer<typeof schema>;

const CreateJobMain = () => {
  const navigate = useNavigate();
  const { user } = useAuthStore();

  // get job creation data
  const { data: jobCreationData } = useJobCreationData() as {
    data: JobCreationData;
  };

  const {
    handleSubmit,
    register,
    setValue,
    formState: { errors },
    watch,
  } = useForm<JobValidation>({
    resolver: zodResolver(schema),
    defaultValues: {
      linkedJobExternalIds: [],
    },
  });

  const selectedClientId = watch("clientId");

  const [isErrorModalOpen, setIsErrorModalOpen] = useState(false);
  const leastDestructiveRef = useRef(null);
  const [isLoading, setIsLoading] = useState(false);

  //assign tab
  const createAssignModal = useDisclosure();
  const [assignList, setAssignList] = useState<AssignTabModel[]>();

  const updateAssign = (newAssign: any) => {
    setAssignList(newAssign);
  };

  useEffect(() => {
    const mappedAssign = assignList?.map((assign) => ({
      id: 0,
      leadEngineerId: assign.leadEngineerId,
      engineerIds: assign.assistantEngineerId,
      estimatedDuration: assign.estimatedDuration,
      scheduleDate: assign.scheduleDate,
      commentsToTech: assign.commentsToTech,
    }));

    if (mappedAssign && mappedAssign.length > 0) {
      setValue("leadEngineerId", mappedAssign[0].leadEngineerId?.toString());
      setValue("engineerIds", mappedAssign[0].engineerIds);
      setValue(
        "estimationDuration",
        mappedAssign[0].estimatedDuration?.toString(),
      );
      setValue("scheduleDate", mappedAssign[0]?.scheduleDate);
      setValue("commentsToTech", mappedAssign[0]?.commentsToTech);
    }
  }, [assignList]);

  const [activeTab, setActiveTab] = useState("Issues");
  const [selectedSite, setSelectedSite] = useState(0);

  //issues
  const createIssueModal = useDisclosure();
  const [issues, setIssues] = useState<IJobIssue[]>();

  const updateIssues = (newIssues: any) => {
    setIssues(newIssues);
  };

  useEffect(() => {
    const mappedIssues = issues?.map((issue) => ({
      id: 0,
      description: issue.issue,
      assetIds:
        issue.assetIds ??
        (issue.assetId && issue.assetId > 0 ? [issue.assetId] : []),
      jobIssuePriority: issue.priority,
    }));

    setValue("jobIssues", mappedIssues);
  }, [issues, setValue]);

  //contacts
  const createClientContactModal = useDisclosure();
  const [selectedContactId, setSelectedContactId] = useState(0);

  useEffect(() => {
    if (selectedContactId !== 0)
      setValue("contactId", selectedContactId?.toString());
  }, [selectedContactId]);

  const filteredContacts = jobCreationData?.contacts?.filter((contact) => {
    return contact.clientId === parseInt(selectedClientId);
  });

  const [clientAddress, setClientAddress] = useState("");

  useEffect(() => {
    const selectedClientData = jobCreationData?.clients?.find(
      (client) => client.id === parseInt(selectedClientId),
    );

    console.log("Selected Client Data:", selectedClientData);

    const addressLine1 = selectedClientData?.addressLine1 ?? "";
    const addressLine2 = selectedClientData?.addressLine2 ?? "";

    setClientAddress(`${addressLine1} ${addressLine2}`.trim());
  }, [selectedClientId, jobCreationData?.clients]);

  const toast = useToast();
  const linkedJobExternalIds = watch("linkedJobExternalIds") ?? [];
  const createJobMutation = useCreateJob(false);

  const onSubmit: SubmitHandler<JobValidation> = async (data) => {
    localStorage.setItem("startTourGuide", JSON.stringify(false));

    if (data.jobIssues === undefined || data.jobIssues.length === 0) {
      setIsErrorModalOpen(true);
      return;
    }

    try {
      setIsLoading(true);

      const newJob: IJob = {
        id: 0,
        companyId: user?.companyId,
        clientId: parseInt(data.clientId),
        siteId: data?.siteId !== "0" ? parseInt(data.siteId) : null,
        contactId: data?.contactId !== "0" ? parseInt(data.contactId) : null,
        jobTypeId: parseInt(data.jobTypeId),
        jobSubTypeId:
          data?.jobSubTypeId !== "0" ? parseInt(data.jobSubTypeId) : null,
        leadEngineerId: parseInt(data.leadEngineerId),
        engineerIds: data.engineerIds,
        techComments: data.commentsToTech,
        jobStatusId: data.leadEngineerId ? 2 : 1,
        scheduleDateEnd: data.scheduleDate,
        estimatedDuration: parseInt(data.estimationDuration),
        createdByUserId: user?.id,
        customerPO: data.customerPO,
        jobIssues: data.jobIssues,
        jobPriorityId:
          data.jobIssues?.reduce((acc, curr) => {
            if (curr.jobIssuePriority === "High") {
              return Math.max(acc, 3);
            } else if (curr.jobIssuePriority === "Medium") {
              return Math.max(acc, 2);
            } else if (curr.jobIssuePriority === "Low") {
              return Math.max(acc, 1);
            }

            return acc;
          }, 0) || 4,
        isActive: true,
        linkedJobExternalIds: data.linkedJobExternalIds,
        //current d
        jobDate: new Date(),
      };

      const createdJob = await createJobMutation.mutateAsync(newJob);

      setIsLoading(false);

      if (createdJob !== undefined) {
        toast({
          title: "Success",
          description: "Job created successfully!",
          status: "success",
          duration: 5000,
          position: "top",
          isClosable: true,
        });

        navigate(`/jobs/${(await createdJob).data?.id}`);
      }
    } catch (e) {
      setIsLoading(false);
    }
  };

  return (
    <Card
      mr={12}
      mb={5}
      p={10}
      borderRadius={8}
      boxShadow={"none"}
      className="joyride-log-job"
    >
      <Heading size="lg" mb={5}>
        Log Job
      </Heading>

      <form onSubmit={handleSubmit(onSubmit)}>
        <Grid
          templateColumns={["repeat(1, 1fr)", "repeat(2, 1fr)"]}
          gridColumnGap={6}
          gridRowGap={6}
          position={"relative"}
          width={{
            base: "100%",
            md: "100%",
            lg: "80%",
          }}
        >
          <CombinedSiteSelect
            label="Client"
            clients={jobCreationData?.clients ?? []}
            sites={[]}
            register={register}
            errors={errors}
            onSelect={(selectedValue) => {
              const [clientId, siteId] = selectedValue.split("/").slice(1);

              // Clear assets belonging to the previous client.
              // Keep existing issue descriptions and priorities.
              if (selectedClientId !== clientId) {
                setIssues((previousIssues) =>
                  previousIssues?.map((issue) => ({
                    ...issue,
                    assetIds: [],
                    assets: [],
                    assetId: null,
                    asset: null,
                    assetName: "",
                  })),
                );
              }

              setSelectedSite(parseInt(siteId));
              setValue("clientId", clientId);
              setValue("siteId", siteId);
            }}
          />

          <CombinedJobTypeSelect
            label="JobType / SubType"
            jobTypes={jobCreationData?.jobTypes ?? []}
            jobSubTypes={jobCreationData?.jobSubTypes ?? []}
            onSelect={(selectedValue) => {
              const [jobTypeId, jobSubTypeId] = selectedValue
                .split("/")
                .slice(1);

              setValue("jobTypeId", jobTypeId);
              setValue("jobSubTypeId", jobSubTypeId);
            }}
            register={register}
            errors={errors}
          />

          <FormControl>
            <HStack>
              <FormLabel>Contact</FormLabel>
              <Spacer />

              {selectedClientId !== undefined && (
                <Button
                  onClick={createClientContactModal.onOpen}
                  variant="link"
                  colorScheme="primary"
                  leftIcon={<AddIcon />}
                >
                  Add
                </Button>
              )}
            </HStack>

            <CombinedContactSelect
              setSelectedContactId={setSelectedContactId}
              selectedClientId={selectedClientId}
              selectedSiteId={selectedSite?.toString()}
              errors={errors}
              register={register}
              contacts={filteredContacts}
            />
          </FormControl>

          <FormControl>
            <FormLabel>Customer PO</FormLabel>

            <Input
              size={{
                base: "md",
                md: "md",
                lg: "lg",
              }}
              {...register("customerPO")}
              placeholder="Enter customer PO. i.e. PO12345"
            />
          </FormControl>

          <Address clientAddress={clientAddress} clientId={selectedClientId} />

          <HStack></HStack>
        </Grid>

        <Tabs
          mb={5}
          color={"Neutral.500"}
          width={{
            base: "100%",
            md: "100%",
            lg: "80%",
          }}
        >
          <TabList>
            <Tab
              color={activeTab === "Issues" ? "Primary.700" : "gray.500"}
              onClick={() => setActiveTab("Issues")}
              className={EJoyrideClassNames.JOYRIDE_ISSUES_TAB}
            >
              Issues <span style={{ color: "red" }}> *</span>
            </Tab>

            <Tab
              color={activeTab === "Assign" ? "Primary.700" : "gray.500"}
              onClick={() => setActiveTab("Assign")}
              className={EJoyrideClassNames.JOYRIDE_ASSIGN_TAB}
            >
              Assign
            </Tab>

            <Tab
              color={activeTab === "LinkedJobs" ? "Primary.700" : "gray.500"}
              onClick={() => setActiveTab("LinkedJobs")}
            >
              Linked Jobs
            </Tab>
          </TabList>

          <TabPanels>
            <TabPanel>
              <JobIssuesMain
                createIssueModal={createIssueModal}
                selectedClientId={selectedClientId}
                issues={issues ?? []}
                updateIssues={updateIssues}
              />
            </TabPanel>

            <TabPanel>
              <AssignMain
                assignlist={assignList ?? []}
                createAssignModal={createAssignModal}
                engineers={jobCreationData?.engineers ?? []}
                updateAssign={updateAssign}
              />
            </TabPanel>

            <TabPanel>
              <LinkedJobs
                linkedJobExternalIds={linkedJobExternalIds}
                onChange={(ids) => setValue("linkedJobExternalIds", ids)}
              />
            </TabPanel>
          </TabPanels>
        </Tabs>

        <Box
          position={"absolute"}
          bottom={4}
          className={EJoyrideClassNames.JOYRIDE_SAVE_BUTTONS}
        >
          {assignList?.[0]?.leadEngineerId === undefined ||
          assignList?.[0]?.leadEngineerId === null ||
          assignList?.[0]?.leadEngineerId === 0 ? (
            <Button
              isLoading={isLoading}
              loadingText="Creating..."
              type="submit"
              colorScheme="#03BAC6"
              borderRadius={8}
              w={32}
              h={12}
              fontWeight={"medium"}
              className="joyride-log-button"
            >
              Log
            </Button>
          ) : (
            <Button
              isLoading={isLoading}
              loadingText="Assigning..."
              type="submit"
              colorScheme="#03BAC6"
              w={32}
              h={12}
              borderRadius={8}
              fontWeight={"medium"}
              className="joyride-log-button"
            >
              Log & Assign
            </Button>
          )}

          <Link to="/jobs">
            <Button
              borderColor={"gray.300"}
              color={"#B0B0B0"}
              variant="outline"
              ml={2}
              borderRadius={8}
              w={32}
              h={12}
              fontWeight={"medium"}
            >
              Cancel
            </Button>
          </Link>
        </Box>

        <br />
        <br />
      </form>

      <AlertDialog
        motionPreset="slideInBottom"
        isOpen={isErrorModalOpen}
        onClose={() => setIsErrorModalOpen(false)}
        isCentered
        leastDestructiveRef={leastDestructiveRef}
      >
        <AlertDialogOverlay />

        <AlertDialogContent
          p={2}
          borderRadius="md"
          borderWidth={1}
          boxShadow="lg"
          bgColor="white"
        >
          <AlertDialogHeader fontSize="lg" fontWeight="bold" color={"red"}>
            <Icon as={FaExclamationCircle} mr={2} /> Validation Error
          </AlertDialogHeader>

          <AlertDialogBody fontSize={"lg"}>
            Please enter at least 1 issue!
          </AlertDialogBody>

          <AlertDialogFooter>
            <Button
              colorScheme="primary"
              onClick={() => setIsErrorModalOpen(false)}
            >
              OK
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <CreateClientContact
        createClientContactModal={createClientContactModal}
        selectedClientId={
          selectedClientId !== undefined ? parseInt(selectedClientId) : 0
        }
      />
    </Card>
  );
};

export default CreateJobMain;
