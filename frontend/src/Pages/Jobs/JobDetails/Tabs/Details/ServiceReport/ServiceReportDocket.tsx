import {
  Box,
  Heading,
  Table,
  Tbody,
  Td,
  Tr,
  Text,
  Thead,
  Th,
  HStack,
  Flex,
  Divider,
  GridItem,
  Grid,
  Badge,
  VStack,
  Image,
} from "@chakra-ui/react";
import clientLogo from "../../../../../../assets/icons/shared/client_logo.svg";
import WorkDocketIcon from "../../../../../../assets/icons/workdocket/WorkDocketIcon";
import ClorfulLocationIcon from "../../../../../../assets/icons/shared/ClorfulLocationIcon";
import ColorfulEmailIcon from "../../../../../../assets/icons/shared/ColorfulEmailIcon";
import ColorfulPhoneIcon from "../../../../../../assets/icons/shared/ColorfulPhoneIcon";
import moment from "moment";
import { IJob } from "../../../../../../interfaces/IJob";
import { formatDateToIrishDate } from "../../../../../../utilities/formatDateToIrishDate";

interface Props {
  job: IJob;
  logo: any;
}

const ServiceReportDocket = ({ job, logo }: Props) => {
  // Sessions included in the Work Docket
  const includedSessions =
    job?.jobSessions?.filter((session) => session.includeInWorkDocket) ?? [];

  // Calculate duration in minutes
  const calculateMinutes = (
    start?: string | Date | null,
    end?: string | Date | null,
  ): number => {
    if (!start || !end) return 0;

    const startDate = moment(start);
    const endDate = moment(end);

    if (!startDate.isValid() || !endDate.isValid()) return 0;

    return Math.max(0, endDate.diff(startDate, "minutes"));
  };

  // Total travel time
  const totalTravelMinutes = includedSessions.reduce(
    (total, session) =>
      total + calculateMinutes(session.travelStart, session.travelEnd),
    0,
  );

  // Total work time
  const totalWorkMinutes = includedSessions.reduce(
    (total, session) =>
      total + calculateMinutes(session.workStart, session.workEnd),
    0,
  );

  // Format minutes as hours and minutes
  const formatDuration = (minutes: number): string => {
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;

    return `${hours}h ${remainingMinutes}m`;
  };
  return (
    <>
      {" "}
      <Box position={"relative"}>
        <Box bgColor={"white"}>
          <Flex
            justifyContent="space-between"
            alignItems="center"
            px={8}
            pb={6}
            minH="120px"
            borderBottom="1px solid #E7E7E7"
          >
            {/* Logo - Top Left */}
            <Image
              src={logo || clientLogo}
              maxW="160px"
              maxH="85px"
              objectFit="contain"
            />

            {/* Title and Job Number - Top Right */}
            <Box textAlign="right">
              <Heading
                fontSize="26px"
                fontWeight="bold"
                color="#1D252B"
                textTransform="uppercase"
                mb={2}
              >
                WORK DOCKET
              </Heading>

              <Text fontSize="13px" color="#666">
                Job No.{" "}
                <Text as="span" fontWeight="bold" color="#1D252B">
                  {job?.externalId}
                </Text>
              </Text>
            </Box>
          </Flex>
          <Grid
            border={"none"}
            style={{
              backgroundColor: "#ffffff",
            }}
            p={2}
            templateColumns={"2.5fr 1fr"}
            gap={10}
            h={"auto"}
          >
            <GridItem pl={2}>
              <Text fontSize={"3xl"} fontWeight={"bold"} mb={5}>
                {job?.client?.name}
              </Text>
              <Flex>
                {/* First column */}
                <Box flex={1.5}>
                  <Text fontSize="lg" fontWeight="bold">
                    Client Address
                  </Text>
                  <HStack position={"relative"} pt={2}>
                    <Box position={"absolute"} top={5}>
                      <ClorfulLocationIcon />
                    </Box>
                    <VStack align={"start"} spacing={0} maxW={220} pl={6}>
                      <Text color="#484646">
                        {job?.client?.addressLine1 ?? "N/A"}
                      </Text>
                      <Text color="#484646">
                        {job?.client?.addressLine2 ?? "N/A"}
                      </Text>
                    </VStack>
                  </HStack>
                </Box>
                {/* Second column */}
                <Box flex={1}>
                  <Text fontSize="lg" fontWeight="bold">
                    Client Contact
                  </Text>
                  <HStack pt={2} position={"relative"}>
                    <Box top={5} position={"absolute"}>
                      <ColorfulEmailIcon />
                    </Box>
                    <Text color="#484646" pl={6} maxW={150}>
                      {job?.client?.primaryContactEmail ?? "N/A"}
                    </Text>
                  </HStack>

                  <HStack pt={2} position={"relative"}>
                    <Box top={5} position={"absolute"}>
                      <ColorfulPhoneIcon />
                    </Box>
                    <Text color="#484646" pl={6} maxW={150}>
                      {job?.client?.primaryContactPhone ?? "N/A"}
                    </Text>
                  </HStack>
                </Box>
              </Flex>
            </GridItem>

            <GridItem
              background={"white"}
              p={5}
              w={"300px"}
              h={"auto"}
              mt={4}
              border={"1px solid lightgray"}
              borderRadius={"6"}
              mr={4}
            >
              <Text fontWeight={"bold"} fontSize={"lg"} mb={2}>
                Job Details
              </Text>
              <HStack>
                <Text fontWeight={"bold"} fontSize={"lg"} w={"150px"}>
                  Job ID
                </Text>
                <Text color={"#484646"} fontWeight={"500"} fontSize={"lg"}>
                  {job?.externalId}
                </Text>
              </HStack>
              <Divider borderWidth={1} mt={2} />
              <HStack mb={3}>
                <Text fontWeight={"bold"} fontSize={"lg"} w={"150px"}>
                  Job Type
                </Text>
                <Text color={"#484646"} fontWeight={"500"} fontSize={"lg"}>
                  {job?.jobType?.name ?? "N/A"}
                </Text>
              </HStack>
              <Divider borderWidth={1} mt={4} />
              <HStack mb={1}>
                <Text fontWeight={"bold"} fontSize={"lg"} w={"150px"}>
                  Job Subtype
                </Text>
                <Text color={"#484646"} fontWeight={"500"} fontSize={"lg"}>
                  {job?.jobSubType?.name ?? "N/A"}
                </Text>
              </HStack>
              <Divider borderWidth={1} mt={4} />
              <HStack mb={1}>
                <Text fontWeight={"bold"} fontSize={"lg"} w={"150px"}>
                  Customer PO
                </Text>
                <Text color={"#484646"} fontWeight={"500"} fontSize={"lg"}>
                  {job?.customerPO ?? "N/A"}
                </Text>
              </HStack>
            </GridItem>
          </Grid>
        </Box>
        <Box>
          <Text
            pl={6}
            fontWeight={"bold"}
            background={"#E8F9FB"}
            h={35}
            borderTop={"1px solid #00ABB6"}
            borderBottom={"1px solid #00ABB6"}
          >
            ISSUES
          </Text>
          <Table
            variant="simple"
            border={"1px solid #E8F9FB"}
            mt={-2}
            // I want border top and button to be teal
          >
            <Thead>
              <Tr>
                <Th
                  textTransform={"capitalize"}
                  fontWeight={"bold"}
                  fontSize={"md"}
                  color={"black"}
                  width={"50%"}
                >
                  Description
                </Th>
                <Th
                  textTransform={"capitalize"}
                  fontWeight={"bold"}
                  fontSize={"md"}
                  color={"black"}
                  width={"50%"}
                >
                  Resolution
                </Th>
              </Tr>
            </Thead>

            <Tbody color={"#484646"}>
              {job?.jobIssues
                ?.filter((a) => a.isActive)
                .map((issue) => (
                  <Tr key={issue.id}>
                    <Td
                      pt={0}
                      lineHeight={1.5}
                      style={{
                        maxWidth: 500,
                      }}
                    >
                      {issue?.description ?? "N/A"}
                    </Td>

                    <Td
                      pt={0}
                      lineHeight={1.5}
                      style={{
                        maxWidth: 500,
                      }}
                    >
                      {issue?.resolution ?? "N/A"}
                    </Td>
                  </Tr>
                ))}
            </Tbody>
          </Table>

          <Text
            background={"#E8F9FB"}
            h={35}
            pl={6}
            fontWeight={"bold"}
            borderTop={"1px solid #00ABB6"}
            borderBottom={"1px solid #00ABB6"}
          >
            SESSIONS
          </Text>

          <Table variant="simple" border={"1px solid #E8F9FB"} mt={-2}>
            <Thead>
              <Tr borderBottom={"2px solid black"}>
                <Th
                  textTransform={"capitalize"}
                  fontWeight={"bold"}
                  fontSize={"md"}
                  color={"black"}
                >
                  #
                </Th>

                <Th
                  textTransform={"capitalize"}
                  fontWeight={"bold"}
                  fontSize={"md"}
                  color={"black"}
                >
                  Travel Start
                </Th>

                <Th
                  textTransform={"capitalize"}
                  fontWeight={"bold"}
                  fontSize={"md"}
                  color={"black"}
                >
                  Work Start
                </Th>
                <Th
                  textTransform={"capitalize"}
                  fontWeight={"bold"}
                  fontSize={"md"}
                  color={"black"}
                >
                  Work End
                </Th>
              </Tr>
            </Thead>
            <Tbody color={"#484646"}>
              {job?.jobSessions
                ?.filter((session) => session.includeInWorkDocket)
                .map((session) => (
                  <Tr key={session.id}>
                    <Td pt={0}>
                      {job?.jobSessions
                        ?.filter((session) => session.includeInWorkDocket)
                        .indexOf(session) + 1}
                    </Td>
                    <Td pt={0}>
                      {session?.travelStart
                        ? formatDateToIrishDate(session?.travelStart.toString())
                        : "-"}
                    </Td>

                    <Td pt={0}>
                      {session?.workStart
                        ? formatDateToIrishDate(session?.workStart.toString())
                        : "-"}
                    </Td>
                    <Td pt={0}>
                      {session?.workEnd
                        ? formatDateToIrishDate(session?.workEnd.toString())
                        : "-"}
                    </Td>
                  </Tr>
                ))}
            </Tbody>
          </Table>
          {/* Session Time Totals */}
          <Flex
            justifyContent="flex-end"
            alignItems="center"
            gap={4}
            px={6}
            py={4}
            background="white"
          >
            {/* Total Travel Time */}
            <HStack
              spacing={4}
              border="1px solid #D9E2E5"
              borderRadius="6px"
              px={4}
              py={3}
              background="white"
            >
              <Text fontSize="12px" fontWeight="bold" color="#484646">
                TOTAL TRAVEL TIME
              </Text>

              <Text fontSize="16px" fontWeight="bold" color="black">
                {formatDuration(totalTravelMinutes)}
              </Text>
            </HStack>

            {/* Total Work Time */}
            <HStack
              spacing={4}
              border="1px solid #00ABB6"
              borderRadius="6px"
              px={4}
              py={3}
              background="#E8F9FB"
            >
              <Text fontSize="12px" fontWeight="bold" color="#484646">
                TOTAL WORK TIME
              </Text>

              <Text fontSize="16px" fontWeight="bold" color="black">
                {formatDuration(totalWorkMinutes)}
              </Text>
            </HStack>
          </Flex>
          {job?.jobParts?.length > 0 && (
            <>
              <Text
                pl={6}
                fontWeight={"bold"}
                background={"#E8F9FB"}
                h={35}
                borderTop={"1px solid #00ABB6"}
                borderBottom={"1px solid #00ABB6"}
              >
                LINE ITEMS
              </Text>
              <Table variant="simple" border={"1px solid #E8F9FB"} mt={-2}>
                <Thead>
                  <Tr>
                    <Th
                      textTransform={"capitalize"}
                      fontWeight={"bold"}
                      fontSize={"md"}
                      color={"black"}
                    >
                      Description
                    </Th>
                    <Th
                      textTransform={"capitalize"}
                      fontWeight={"bold"}
                      fontSize={"md"}
                      color={"black"}
                    >
                      Quantity
                    </Th>
                    <Th
                      textTransform={"capitalize"}
                      fontWeight={"bold"}
                      fontSize={"md"}
                      color={"black"}
                    >
                      Unit Cost
                    </Th>
                    <Th
                      textTransform={"capitalize"}
                      fontWeight={"bold"}
                      fontSize={"md"}
                      color={"black"}
                      pb={5}
                    >
                      Total Cost
                    </Th>
                  </Tr>
                </Thead>

                <Tbody color={"#484646"}>
                  {job?.jobParts?.map((part) => (
                    <>
                      <Tr>
                        <Td>{part?.product.description ?? "N/A"}</Td>
                        <Td>{part?.quantity ?? "N/A"}</Td>
                        <Td>{part?.product.jobPrice ?? "N/A"}</Td>
                        <Td>{part?.quantity * part?.product?.jobPrice}</Td>
                      </Tr>
                    </>
                  ))}
                </Tbody>
              </Table>
            </>
          )}
        </Box>
      </Box>
    </>
  );
};

export default ServiceReportDocket;
