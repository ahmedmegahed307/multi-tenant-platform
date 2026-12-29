import {
  Heading,
  Avatar,
  Box,
  Center,
  Image,
  Flex,
  Text,
  Stack,
  Button,
  useColorModeValue,
  Card,
  Table,
  Thead,
  Tr,
  Th,
  Tbody,
  Td,
  TableContainer,
  Icon,
  SimpleGrid,
  CardFooter,
  CardHeader,
  CardBody,
} from "@chakra-ui/react";
import { useDynamicReportStore } from "../../store/DynamicReportSore";
import { Link } from "react-router-dom";
import {
  FaCheckCircle,
  FaMedal,
  FaTasks,
  FaThumbsUp,
  FaToolbox,
} from "react-icons/fa";
import NoResultFound from "./NoResultFound";
import { MdLocationCity } from "react-icons/md";
const DynamicTable = () => {
  const { result } = useDynamicReportStore();
  if (result?.rows.length === 0) {
    return <NoResultFound title={"Result"} />;
  }

  let ReportComponent;

  if (result == null) {
    ReportComponent = <NoResultFound title={"Result"} />;
  } else if (
    result.title === "JobPerformanceReport" ||
    result.title === "TravelVsWorkTimeReport"
  ) {
    ReportComponent = <JobPerformance />;
  } else if (result.title === "EngineerPerformanceReport") {
    ReportComponent = <EngineerPerformance />;
  } else if (result.title === "MaintenanceReport") {
    ReportComponent = <MaintenancePerformance />;
  } else if (result.title === "LocationReport") {
    ReportComponent = <LocationReport />;
  } else if (result.title === "SystemAnalysisReport") {
    ReportComponent = <SystemAnalysisReport />;
  }

  return (
    <Card mr={12} mb={5} p={10} borderRadius={8} boxShadow={"none"}>
      <Heading size={"md"} mb={4}>
        AI Report
      </Heading>
      {ReportComponent}
    </Card>
  );
};

export default DynamicTable;
const EngineerPerformance = () => {
  const { result } = useDynamicReportStore();
  if (result?.rows.length === 0) {
    return <NoResultFound title={"Result"} />;
  }
  return (
    <>
      <Center py={6}>
        <Box
          maxW={"700px"}
          w={"full"}
          bg={useColorModeValue("white", "gray.800")}
          boxShadow={"1xl"}
          rounded={"md"}
          overflow={"hidden"}
        >
          <Image
            h={"150px"}
            w={"full"}
            src={
              "https://images.unsplash.com/photo-1612865547334-09cb8cb455da?ixid=MXwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHw%3D&ixlib=rb-1.2.1&auto=format&fit=crop&w=634&q=80"
            }
            objectFit="cover"
            alt="#"
          />
          <Flex justify={"center"} mt={-12}>
            <Avatar
              bg={"Primary.500"}
              textColor={"white"}
              name={result?.rows[0][1]}
              src="https://bit.ly/broken-lisdsdsdnk"
              size={"xl"}
              css={{
                border: "2px solid white",
              }}
            />
          </Flex>

          <Box p={6}>
            <Stack spacing={0} align={"center"} mb={5}>
              <Heading fontSize={"5xl"} fontWeight={500} fontFamily={"body"}>
                {result?.rows[0][1]}
              </Heading>
              <Flex
                align={"center"}
                color={"black"}
                fontSize={"3xl"}
                fontWeight={500}
                fontFamily={"body"}
              >
                <FaMedal style={{ marginRight: "4px", color: "gold" }} />
                <Text>Best Performer</Text>
              </Flex>
            </Stack>

            <Stack direction={"row"} justify={"center"} spacing={6}>
              <Stack spacing={0} align={"center"}>
                <Text fontWeight={600}>{result?.rows[0][2]}</Text>
                <Text color={"gray.500"}>Completed Jobs</Text>
              </Stack>
              <Stack spacing={0} align={"center"}>
                <Text fontWeight={600}>70</Text>
                <Text color={"gray.500"}>Completed Hours</Text>
              </Stack>
              <Stack spacing={0} align={"center"}>
                <Text fontWeight={600}>{result?.rows[0][3]}</Text>
                <Text color={"gray.500"}>Duration of each job</Text>
              </Stack>
            </Stack>
            <Link
              to={`/globalSettings/userInfo/${result?.rows[0][0]}`}
              target="_blank"
            >
              <Button
                w={"full"}
                mt={8}
                bg={"Primary.700"}
                color={"white"}
                rounded={"md"}
                _hover={{
                  transform: "translateY(-2px)",
                  boxShadow: "lg",
                }}
                leftIcon={<FaThumbsUp />}
              >
                Profile
              </Button>
            </Link>
          </Box>
        </Box>
      </Center>

      <JobPerformance />
    </>
  );
};

const JobPerformance = () => {
  const { result } = useDynamicReportStore();
  if (result?.rows.length === 0) {
    return <NoResultFound title={"Result"} />;
  }
  return (
    <TableContainer>
      <Table
        variant="simple"
        size="md"
        borderWidth="1px"
        borderRadius="md"
        overflow="hidden"
      >
        <Thead bg="Primary.700">
          <Tr>
            {result?.headers?.map((header, index) => (
              <Th key={index} color="white" fontSize="lg" py={4}>
                {header}
              </Th>
            ))}
          </Tr>
        </Thead>
        <Tbody>
          {result?.rows?.map((row, rowIndex) => (
            <Tr
              key={rowIndex}
              _hover={{ bg: "teal.50", transform: "scale(1.01)" }}
              transition="all 0.2s ease-in-out"
            >
              {row.map((cell, cellIndex) => (
                <Td key={cellIndex} fontSize="md" py={3} px={4}>
                  {cell}
                </Td>
              ))}
            </Tr>
          ))}
        </Tbody>
      </Table>
    </TableContainer>
  );
};

const MaintenancePerformance = () => {
  const { result } = useDynamicReportStore();
  if (result?.rows.length === 0) {
    return <NoResultFound title={"Result"} />;
  }

  return (
    <>
      <Center py={6}>
        <Box
          maxW={"500px"}
          w={"full"}
          bg={useColorModeValue("white", "gray.800")}
          boxShadow={"2xl"}
          rounded={"lg"}
          overflow={"hidden"}
          transition="transform 0.2s"
          _hover={{ transform: "scale(1.05)" }}
        >
          <Box p={6}>
            <Stack spacing={3} align={"center"} mb={5}>
              <Icon as={FaToolbox} w={10} h={10} color="teal.500" />
              <Heading
                fontSize={"4xl"}
                fontWeight={600}
                fontFamily={"body"}
                color={useColorModeValue("gray.700", "white")}
              >
                {result?.rows[0][1]}
              </Heading>
              <Flex align={"center"} color={"gray.500"}>
                <Icon as={FaMedal} w={6} h={6} color="gold" mr={2} />
                <Text fontSize={"2xl"} fontWeight={500}>
                  Most Used
                </Text>
              </Flex>
            </Stack>

            <Stack direction={"row"} justify={"center"} spacing={6}>
              <Stack spacing={1} align={"center"}>
                <Icon as={FaTasks} w={6} h={6} color="teal.400" />
                <Text fontWeight={600} fontSize={"xl"}>
                  {result?.rows[0][2]}
                </Text>
                <Text color={"gray.500"}>Jobs Included</Text>
              </Stack>
            </Stack>
          </Box>
        </Box>
      </Center>

      <JobPerformance />
    </>
  );
};

const LocationReport = () => {
  const { result } = useDynamicReportStore();
  if (result?.rows.length === 0) {
    return <NoResultFound title={"Result"} />;
  }
  return (
    <>
      <Center py={6}>
        <Box
          maxW={"500px"}
          w={"full"}
          bg={useColorModeValue("white", "gray.800")}
          boxShadow={"2xl"}
          rounded={"lg"}
          overflow={"hidden"}
          transition="transform 0.2s"
          _hover={{ transform: "scale(1.05)" }}
        >
          <Box p={6}>
            <Stack spacing={3} align={"center"} mb={5}>
              <Icon as={MdLocationCity} w={10} h={10} color="teal.500" />
              <Heading
                fontSize={"4xl"}
                fontWeight={600}
                fontFamily={"body"}
                color={useColorModeValue("gray.700", "white")}
              >
                {result?.rows[0][1]}
              </Heading>
              <Flex align={"center"} color={"gray.500"}>
                <Icon as={FaMedal} w={6} h={6} color="gold" mr={2} />
                <Text fontSize={"2xl"} fontWeight={500}>
                  Most Used
                </Text>
              </Flex>
            </Stack>

            <Stack direction={"row"} justify={"center"} spacing={6}>
              <Stack spacing={1} align={"center"}>
                <Icon as={FaTasks} w={6} h={6} color="teal.400" />
                <Text fontWeight={600} fontSize={"xl"}>
                  {result?.rows[0][8]}
                </Text>
                <Text color={"gray.500"}>Jobs Included</Text>
              </Stack>
            </Stack>
          </Box>
        </Box>
      </Center>

      <JobPerformance />
    </>
  );
};

const SystemAnalysisReport = () => {
  const { result } = useDynamicReportStore();

  if (result?.rows.length === 0) {
    return <NoResultFound title={"Result"} />;
  }

  // Function to build the report narrative using cards
  const buildReport = () => {
    // Sort the rows based on insight
    const sortedRows = result.rows.sort((a, b) => {
      if (a[2].includes("⚠️") && !b[2].includes("⚠️")) return -1; // Warning first
      if (b[2].includes("⚠️") && !a[2].includes("⚠️")) return 1;
      if (a[2].includes("✔️") && !b[2].includes("✔️")) return -1; // Positive insights next
      if (b[2].includes("✔️") && !a[2].includes("✔️")) return 1;
      return 0; // Keep the rest in original order
    });

    return sortedRows.map((row, index) => {
      const [metric, value, insight] = row;
      let insightIcon = null;
      let insightText = "";

      // Determine the icon and styling based on the insight
      if (insight.includes("⚠️")) {
        insightText = `${insight}`;
      } else if (insight.includes("✔️")) {
        insightIcon = <Icon as={FaCheckCircle} color="green.500" mr={2} />;
        insightText = `Good: ${insight}`;
      }

      return (
        <Card
          key={index}
          bg={useColorModeValue("white", "gray.700")}
          shadow="lg"
          p={4}
        >
          <CardHeader>
            <Heading size="md" color="teal.600">
              {metric}
            </Heading>
          </CardHeader>
          <CardBody>
            <Text fontSize="xl" color="teal.500" fontWeight="bold">
              {value}
            </Text>
          </CardBody>
          {insight && (
            <CardFooter>
              <Text
                color={insight.includes("⚠️") ? "red.500" : "green.500"}
                fontSize="lg"
              >
                {insightIcon} {insightText}
              </Text>
            </CardFooter>
          )}
        </Card>
      );
    });
  };

  return (
    <Center>
      <Box
        w={"full"}
        bg={useColorModeValue("white", "gray.800")}
        boxShadow={"lg"}
        rounded={"lg"}
        p={10}
      >
        <SimpleGrid columns={{ base: 1, md: 3 }} spacing={6}>
          {buildReport()}
        </SimpleGrid>
      </Box>
    </Center>
  );
};
