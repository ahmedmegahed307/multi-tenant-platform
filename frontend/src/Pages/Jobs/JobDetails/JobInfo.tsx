import { useEffect, useState } from "react";
import {
  Box,
  Tab,
  TabList,
  TabPanel,
  TabPanels,
  Tabs,
  HStack,
  Text,
  Card,
} from "@chakra-ui/react";
import { Link, useLocation, useParams } from "react-router-dom";
import IsLoading from "../../GeneralComponents/IsLoading";
import IsError from "../../GeneralComponents/IsError";
import { ArrowBackIcon } from "@chakra-ui/icons";
import History from "./Tabs/History/History";
import { SessionMain } from "./Tabs/Session/SessionMain";
import JobMaintenanceSheetMain from "./Tabs/MaintenanceSheet/JobMaintenanceSheetMain";
import Signature from "./Tabs/Signature/Signature";
import Attachment from "./Tabs/Attachment/Attachment";
import useGetJobDetails from "../../../hooks/Jobs/useGetJobDetails";
import JobDetails from "./Tabs/Details/JobDetails";
import IssuesMain from "./Tabs/Issues/IssuesMain";
import PartsMain from "./Tabs/Parts/PartsMain";

const JobInfo = () => {
  const { id } = useParams();
  const { data: job, isLoading, isError } = useGetJobDetails(parseInt(id));
  const [selectedTab, setSelectedTab] = useState(0);
  const [hasFetchedIssues, setHasFetchedIssues] = useState(false);
  const [hasFetchedSessions, setHasFetchedSessions] = useState(false);
  const [hasFetchedMSheets, setHasFetchedMSheets] = useState(false);
  const [hasFetchedParts, setHasFetchedParts] = useState(false);
  const [hasFetchedAttachments, setHasFetchedAttachments] = useState(false);
  const [hasFetchedSignatures, setHasFetchedSignatures] = useState(false);
  const [hasFetchedHistory, setHasFetchedHistory] = useState(false);

  const location = useLocation();
  const { state } = location;
  const [activeTab, setActiveTab] = useState(state?.activeTab || "Details");

  useEffect(() => {
    setActiveTab(state?.activeTab || "Details");
    // setSelectedTab(state?.activeTab === "MSheets" ? 3 : 0);
  }, [state]);
  const handleTabChange = (index: number) => {
    setSelectedTab(index);

    switch (index) {
      case 1:
        if (!hasFetchedIssues) setHasFetchedIssues(true);
        break;
      case 2:
        if (!hasFetchedSessions) setHasFetchedSessions(true);
        break;
      case 3:
        if (!hasFetchedMSheets) setHasFetchedMSheets(true);
        break;
      case 4:
        if (!hasFetchedParts) setHasFetchedParts(true);
        break;
      case 5:
        if (!hasFetchedAttachments) setHasFetchedAttachments(true);
        break;
      case 6:
        if (!hasFetchedSignatures) setHasFetchedSignatures(true);
        break;
      case 7:
        if (!hasFetchedHistory) setHasFetchedHistory(true);
        break;
      default:
        break;
    }
  };
  if (isLoading) {
    return <IsLoading />;
  }
  if (isError) return <IsError />;

  return (
    <Card mr={8} mb={5} p={10} borderRadius={8} boxShadow={"none"}>
      <Box mb={5}>
        <Text fontSize={"20px"} fontWeight={"bold"} mb={2}>
          Job No. {job?.externalId} / {job?.jobStatus?.status}
        </Text>
        <Link to={"/jobs"}>
          <HStack
            fontSize={"14px"}
            align={"flex-start"}
            color={"Neutral.500"}
            spacing={0}
            _hover={{ color: "Primary.700" }}
          >
            <ArrowBackIcon mt={1} />
            <Text>Back to job lists</Text>
          </HStack>
        </Link>
      </Box>
      <Tabs
        w={{
          base: "100%",
          lg: "80%",
        }}
        orientation="horizontal"
        variant="line"
        index={selectedTab}
        onChange={handleTabChange}
      >
        <TabList
          as="div"
          display="grid"
          gridTemplateColumns={{
            base: "repeat(2, 1fr)",
            lg: "repeat(8, 1fr)",
          }}
          gap={10}
        >
          <Tab
            color={activeTab === "Details" ? "Primary.700" : "Neutral.500"}
            onClick={() => setActiveTab("Details")}
          >
            Details
          </Tab>
          <Tab
            color={activeTab === "Issues" ? "Primary.700" : "Neutral.500"}
            onClick={() => setActiveTab("Issues")}
          >
            Issues
          </Tab>

          <Tab
            color={activeTab === "Sessions" ? "Primary.700" : "Neutral.500"}
            onClick={() => setActiveTab("Sessions")}
          >
            Sessions
          </Tab>
          <Tab
            color={activeTab === "MSheets" ? "Primary.700" : "Neutral.500"}
            onClick={() => setActiveTab("MSheets")}
          >
            Job MS
          </Tab>
          <Tab
            color={activeTab === "Parts" ? "Primary.700" : "Neutral.500"}
            onClick={() => setActiveTab("Parts")}
          >
            Parts
          </Tab>
          <Tab
            color={activeTab === "attachments" ? "Primary.700" : "Neutral.500"}
            onClick={() => setActiveTab("attachments")}
          >
            Photos
          </Tab>
          <Tab
            color={activeTab === "Signatures" ? "Primary.700" : "Neutral.500"}
            onClick={() => setActiveTab("Signatures")}
          >
            Signatures
          </Tab>
          <Tab
            color={activeTab === "History" ? "Primary.700" : "Neutral.500"}
            onClick={() => setActiveTab("History")}
          >
            History
          </Tab>
        </TabList>
      </Tabs>
      <Tabs w="full" index={selectedTab} onChange={handleTabChange}>
        <TabPanels>
          <TabPanel>
            <JobDetails job={job} />
          </TabPanel>
          <TabPanel>
            {hasFetchedIssues && <IssuesMain jobId={parseInt(id)} />}
          </TabPanel>
          <TabPanel>
            {hasFetchedSessions && <SessionMain jobId={parseInt(id)} />}
          </TabPanel>
          <TabPanel>
            {hasFetchedMSheets && (
              <JobMaintenanceSheetMain jobId={parseInt(id)} />
            )}
          </TabPanel>
          <TabPanel>
            {hasFetchedParts && <PartsMain jobId={parseInt(id)} />}
          </TabPanel>

          <TabPanel>
            {hasFetchedAttachments && <Attachment jobId={parseInt(id)} />}
          </TabPanel>
          <TabPanel>
            {hasFetchedSignatures && (
              <Signature
                engineerSignature={job?.engineerSignature}
                clientSignature={job?.clientSignature}
                engineerNameOnSignature={job?.engineerNameOnSignature}
                clientNameOnSignature={job?.clientNameOnSignature}
              />
            )}
          </TabPanel>
          <TabPanel>
            {hasFetchedHistory && <History jobId={parseInt(id)} />}
          </TabPanel>
        </TabPanels>
      </Tabs>
    </Card>
  );
};

export default JobInfo;
