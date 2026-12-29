import {
  Tabs,
  TabPanels,
  TabPanel,
  TabList,
  Tab,
  Flex,
  HStack,
  Box,
  Button,
  Heading,
  Card,
  Input,
  InputGroup,
  InputLeftElement,
  Spacer,
  Wrap,
  WrapItem,
} from "@chakra-ui/react";
import { NavLink, useLocation } from "react-router-dom";
import { AddIcon } from "@chakra-ui/icons";
import { useEffect, useState } from "react";
import {
  FilterOption,
  filterOptions,
  JobStatusStatic,
} from "../../../statics/StaticData";
import {
  useAdminAllJobs,
  useAdminPagedJobs,
} from "../../../hooks/Jobs/useAdminJobs";
import moment from "moment";
import { IJob } from "../../../interfaces/IJob";
import IsError from "../../GeneralComponents/IsError";
import { ExportJob } from "../../../interfaces/IExportInterfaces";
import MainSearchIcon from "../../../assets/icons/shared/MainSearchIcon";
import ExportToExcel from "../../GeneralComponents/ExportToExcel";
import AllJobsTable from "./AllJobsTable";
import PaginationServer from "../../GeneralComponents/PaginationServer";
import useGetJobCounts from "../../../hooks/Jobs/useGetJobCounts";
import { EJoyrideClassNames } from "../../../enums/EJoyrideClassNames";
import ExportAll from "../../GeneralComponents/ExportAll";

const JobList = () => {
  const location = useLocation();
  const statusName = location.state?.status as JobStatusStatic;

  const [exportedData, setExportedData] = useState<ExportJob[]>();
  const [page, setPage] = useState<number>(1);
  const [size, setSize] = useState<number>(10);
  const [keyword, setKeyword] = useState<string>("");

  // 🆕 Single status selection for tabs
  const [selectedStatus, setSelectedStatus] = useState<string>(
    statusName || "",
  );
  const { data: jobsCount } = useGetJobCounts();
  const { data, isLoading, isError } = useAdminPagedJobs(
    true,
    keyword,
    selectedStatus,
    page,
    size,
  );
  //for export to excel
  const { refetch: fetchAllJobs, isFetching: isExporting } = useAdminAllJobs(
    true,
    keyword,
    selectedStatus,
  );

  const handleExport = async (): Promise<ExportJob[]> => {
    const { data, error } = await fetchAllJobs();

    if (error) throw error;

    return (data ?? []).map((item: IJob) => ({
      externalId: item.externalId,
      client: item.client?.name,
      address:
        [item.client?.addressLine1, item.client?.addressLine2]
          .filter(Boolean)
          .join(" ") || "-",
      type: item.jobType?.name,
      subtype: item.jobSubType?.name,

      ...(!isOpen && {
        assignee:
          `${item.leadEngineer?.firstName ?? ""} ${item.leadEngineer?.lastName ?? ""}`.trim(),
        scheduleDate: item.scheduleDateEnd
          ? moment(item.scheduleDateEnd).toString()
          : "-",
      }),

      status: item.jobStatus?.status,
      priority: item.jobPriority?.priority,

      ...(isResolved && {
        closingDelay: item.jobClosingDelay?.reason ?? "-",
      }),
    }));
  };
  const isOpen = selectedStatus === "Open";
  const isResolved = selectedStatus === "Resolved";

  const headers = [
    "ID",
    "Client",
    "Address",
    "Type",
    "Subtype",
    ...(!isOpen ? ["Engineer", "ScheduleDate"] : []),
    "Status",
    "Priority",
    ...(isResolved ? ["Closing Delay"] : []),
  ];

  const keys = [
    "externalId",
    "client",
    "address",
    "type",
    "subtype",
    ...(!isOpen ? ["assignee", "scheduleDate"] : []),
    "status",
    "priority",
    ...(isResolved ? ["closingDelay"] : []),
  ];

  if (isError) return <IsError />;

  return (
    <Card mr={12} mb={5} p={10} borderRadius={8} boxShadow={"none"}>
      <Box h={"full"} w={"full"} borderColor="gray.200">
        <Flex direction={"column"} h={"full"} mx="auto" ml={5} mt={5}>
          <Flex
            w="full"
            direction={{ base: "column", md: "row" }}
            mt={4}
            gap={4}
            flexWrap="wrap"
            alignItems={{ base: "flex-start", md: "center" }}
          >
            <Wrap
              spacing={4}
              className={EJoyrideClassNames.JOYRIDE_JOBSTATUSFILTERS}
            >
              {filterOptions.map((option) => {
                const isActive = selectedStatus === option.value;

                const count =
                  option.label === "ALL"
                    ? Object.values(jobsCount || {}).reduce(
                        (acc, val) => ((acc as any) + val) as any,
                        0,
                      )
                    : (jobsCount?.[option.value.toUpperCase()] ?? 0);
                return (
                  <WrapItem key={option.value}>
                    <Button
                      variant="ghost"
                      onClick={() => {
                        setSelectedStatus(option.value);
                        setPage(1);
                      }}
                      px={4}
                      py={3}
                      fontWeight="medium"
                      borderRadius="8"
                      borderWidth={isActive ? "1px" : "0px"}
                      bg={isActive ? "#E8FBFC" : "#F1F1F1"}
                      color={isActive ? "#00ABB6" : "gray.600"}
                      _hover={{
                        bg: "#E8FBFC",
                        color: "#00ABB6",
                      }}
                    >
                      <Flex
                        alignItems="center"
                        color={isActive ? "#00ABB6" : "gray.400"}
                      >
                        <Box
                          mr={2}
                          fontSize="sm"
                          fontWeight="bold"
                          bg={isActive ? "Primary.500" : "#DADADA"}
                          color={isActive ? "white" : "black"}
                          borderRadius="6"
                          px={2}
                          py={1}
                          minW="24px"
                          textAlign="center"
                        >
                          {count}
                        </Box>
                        {option.label}
                      </Flex>
                    </Button>
                  </WrapItem>
                );
              })}
            </Wrap>

            <Spacer />

            <Box mt={{ base: 4, md: 0 }} mr={8}>
              <ExportAll
                data={[]}
                headers={headers}
                keys={keys}
                sheetName={"Jobs_List"}
                onFetchData={handleExport}
                isLoading={isExporting}
              />

              <Button
                ml={4}
                borderRadius={8}
                as={NavLink}
                to="/jobs/addJob"
                variant={"outline"}
                leftIcon={<AddIcon fontSize={"10"} color={"white"} />}
                bgColor={"#00ABB6"}
                color={"white"}
                h={12}
                w={32}
                _hover={{
                  bgColor: "#00ABB6",
                }}
                className={EJoyrideClassNames.JOYRIDE_NEW_JOB_BUTTON}
              >
                New Job
              </Button>
            </Box>
          </Flex>

          <InputGroup
            width={{ base: "100%", md: "50%", lg: "30%" }}
            mb={4}
            mt={2}
            className={EJoyrideClassNames.JOYRIDE_JOBLIST}
          >
            <InputLeftElement pointerEvents="none" pt={2} pl={5}>
              <MainSearchIcon />
            </InputLeftElement>
            <Input
              pl={12}
              h={"12"}
              borderRadius={"10"}
              focusBorderColor="Primary.500"
              placeholder="Enter filter"
              _placeholder={{
                color: "Neutral.500",
                opacity: "0.7",
              }}
              onChange={(e) => setKeyword(e.target.value)}
            />
          </InputGroup>

          <AllJobsTable
            data={data?.listItems}
            isLoading={isLoading}
            selectedStatus={selectedStatus}
          />
          <PaginationServer
            data={data}
            size={size}
            setPage={setPage}
            setSize={setSize}
          />
        </Flex>
      </Box>
    </Card>
  );
};

export default JobList;
