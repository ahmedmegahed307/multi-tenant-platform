import { IJob } from "../../../../../../interfaces/IJob";
import {
  Flex,
  Text,
  HStack,
  Box,
  Heading,
  Table,
  Thead,
  Tr,
  Th,
  Tbody,
  Td,
  Grid,
  GridItem,
  Divider,
  VStack,
  TableContainer,
  Image,
} from "@chakra-ui/react";

import ClorfulLocationIcon from "../../../../../../assets/icons/shared/ClorfulLocationIcon";
import ColorfulEmailIcon from "../../../../../../assets/icons/shared/ColorfulEmailIcon";
import ColorfulPhoneIcon from "../../../../../../assets/icons/shared/ColorfulPhoneIcon";
import clientLogo from "../../../../../../assets/icons/shared/client_logo.svg";
import { Link } from "react-router-dom";

interface Props {
  job: IJob;
  logo: any;
}

const ServiceReportDetails = ({ job, logo }: Props) => {
  const sectionHeader = (title: string) => (
    <Box
      background="#E8F9FB"
      borderTop="1px solid #00ABB6"
      borderBottom="1px solid #00ABB6"
      px={6}
      py={2}
    >
      <Text fontWeight="bold" color="#1D252B">
        {title}
      </Text>
    </Box>
  );

  const tableHeadingProps = {
    textTransform: "capitalize" as const,
    fontWeight: "bold",
    fontSize: "md",
    color: "black",
  };

  return (
    <Box
      border="1px solid #E7E7E7"
      bg="white"
      color="#1D252B"
      width="100%"
      overflow="hidden"
    >
      {/* HEADER */}
      <Flex
        justifyContent="space-between"
        alignItems="center"
        px={8}
        py={6}
        minH="120px"
        borderBottom="1px solid #E7E7E7"
        gap={4}
        flexWrap="wrap"
      >
        <Image
          src={logo || clientLogo}
          maxW="160px"
          maxH="85px"
          objectFit="contain"
        />

        <Box textAlign="right">
          <Heading
            fontSize="26px"
            fontWeight="bold"
            color="#1D252B"
            textTransform="uppercase"
            mb={2}
          >
            SERVICE REPORT
          </Heading>

          <Text fontSize="13px" color="#666">
            Job No.{" "}
            <Text as="span" fontWeight="bold" color="#1D252B">
              {job?.externalId ?? "N/A"}
            </Text>
          </Text>
        </Box>
      </Flex>

      {/* CLIENT AND JOB DETAILS */}
      <Grid
        bg="white"
        p={4}
        templateColumns={{
          base: "1fr",
          lg: "minmax(0, 2.5fr) minmax(280px, 1fr)",
        }}
        gap={6}
      >
        <GridItem>
          <Text fontSize="3xl" fontWeight="bold" mb={5}>
            {job?.client?.name ?? "N/A"}
          </Text>

          <Flex direction={{ base: "column", md: "row" }} gap={6}>
            {/* CLIENT ADDRESS */}
            <Box flex={1.5} minW={0}>
              <Text fontSize="lg" fontWeight="bold">
                Client Address
              </Text>

              <HStack align="start" pt={2}>
                <Box pt={1}>
                  <ClorfulLocationIcon />
                </Box>

                <VStack align="start" spacing={0}>
                  <Text color="#484646">
                    {job?.client?.addressLine1 ?? "N/A"}
                  </Text>
                  <Text color="#484646">
                    {job?.client?.addressLine2 ?? "N/A"}
                  </Text>
                </VStack>
              </HStack>
            </Box>

            {/* CLIENT CONTACT */}
            <Box flex={1} minW={0}>
              <Text fontSize="lg" fontWeight="bold">
                Client Contact
              </Text>

              <HStack pt={2} align="start">
                <Box pt={1}>
                  <ColorfulEmailIcon />
                </Box>
                <Text color="#484646" overflowWrap="anywhere">
                  {job?.client?.primaryContactEmail ?? "N/A"}
                </Text>
              </HStack>

              <HStack pt={3} align="start">
                <Box pt={1}>
                  <ColorfulPhoneIcon />
                </Box>
                <Text color="#484646">
                  {job?.client?.primaryContactPhone ?? "N/A"}
                </Text>
              </HStack>
            </Box>
          </Flex>
        </GridItem>

        {/* JOB DETAILS */}
        <GridItem>
          <Box bg="white" p={5} border="1px solid lightgray" borderRadius="6px">
            <Text fontWeight="bold" fontSize="lg" mb={3}>
              Job Details
            </Text>

            <HStack justify="space-between" align="start">
              <Text fontWeight="bold">Job ID</Text>
              <Text color="#484646" fontWeight="500">
                {job?.externalId ?? "N/A"}
              </Text>
            </HStack>

            <Divider my={3} />

            <HStack justify="space-between" align="start">
              <Text fontWeight="bold">Job Type</Text>
              <Text color="#484646" fontWeight="500">
                {job?.jobType?.name ?? "N/A"}
              </Text>
            </HStack>

            <Divider my={3} />

            <HStack justify="space-between" align="start">
              <Text fontWeight="bold">Job Subtype</Text>
              <Text color="#484646" fontWeight="500">
                {job?.jobSubType?.name ?? "N/A"}
              </Text>
            </HStack>
            <Divider my={3} />

            <HStack justify="space-between" align="start">
              <Text fontWeight="bold">Customer PO</Text>
              <Text color="#484646" fontWeight="500">
                {job?.customerPO ?? "N/A"}
              </Text>
            </HStack>
          </Box>
        </GridItem>
      </Grid>

      {/* WORK DOCKET */}
      {sectionHeader("WORK DOCKET")}

      <TableContainer>
        <Table variant="simple" border="1px solid #E8F9FB">
          <Thead>
            <Tr>
              <Th {...tableHeadingProps} w="85%">
                Engineer
              </Th>
              <Th {...tableHeadingProps} w="15%">
                Actions
              </Th>
            </Tr>
          </Thead>

          <Tbody color="#484646">
            <Tr>
              <Td whiteSpace="normal" overflowWrap="anywhere">
                {job?.leadEngineer
                  ? `${job.leadEngineer.firstName} ${job.leadEngineer.lastName} (Tech)`
                  : "N/A"}
              </Td>

              <Td>
                <Link
                  to={`/jobs/${job.id}/workDocket`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Text
                    as="span"
                    color="#00ABB6"
                    textDecoration="underline"
                    fontWeight="500"
                    _hover={{ color: "#008F99" }}
                  >
                    View
                  </Text>
                </Link>
              </Td>
            </Tr>
          </Tbody>
        </Table>
      </TableContainer>

      {/* MAINTENANCE SHEETS */}
      {sectionHeader("MAINTENANCE SHEETS")}

      <TableContainer>
        <Table variant="simple" border="1px solid #E8F9FB">
          <Thead>
            <Tr>
              <Th {...tableHeadingProps} w="60%">
                Maintenance Sheet
              </Th>
              <Th {...tableHeadingProps} w="25%">
                Status
              </Th>
              <Th {...tableHeadingProps} w="15%">
                Actions
              </Th>
            </Tr>
          </Thead>

          <Tbody color="#484646">
            {job?.jobMSs?.length ? (
              job.jobMSs.map((jobms, index) => (
                <Tr key={jobms.id} bg={index % 2 !== 0 ? "#FAFAFA" : "white"}>
                  <Td whiteSpace="normal" overflowWrap="anywhere">
                    {jobms?.maintenanceSheet?.name ?? "N/A"}
                  </Td>

                  <Td
                    color={jobms?.isCompleted ? "green.600" : "red.500"}
                    fontWeight="500"
                  >
                    {jobms?.isCompleted ? "Completed" : "Not Completed"}
                  </Td>

                  <Td>
                    <Link
                      to={`/jobs/${job.id}/ms/${jobms.id}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Text
                        as="span"
                        color="#00ABB6"
                        textDecoration="underline"
                        fontWeight="500"
                        _hover={{ color: "#008F99" }}
                      >
                        View
                      </Text>
                    </Link>
                  </Td>
                </Tr>
              ))
            ) : (
              <Tr>
                <Td colSpan={3} textAlign="center" color="gray.500" py={6}>
                  No maintenance sheets available.
                </Td>
              </Tr>
            )}
          </Tbody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default ServiceReportDetails;
