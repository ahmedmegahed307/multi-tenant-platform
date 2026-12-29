import { IJob } from "../../../../../../interfaces/IJob";
import { IJobSession } from "../../../../../../interfaces/IJobSession";
import { useRef, useState } from "react";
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
  Input,
  Checkbox,
  Button,
  Spacer,
  useToast,
} from "@chakra-ui/react";

import ClorfulLocationIcon from "../../../../../../assets/icons/shared/ClorfulLocationIcon";
import ColorfulEmailIcon from "../../../../../../assets/icons/shared/ColorfulEmailIcon";
import ColorfulPhoneIcon from "../../../../../../assets/icons/shared/ColorfulPhoneIcon";
import clientLogo from "../../../../../../assets/icons/shared/client_logo.svg";
import useJobSessionMutation from "../../../../../../hooks/Jobs/useJobSessionMutation";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { IoCalendarOutline } from "react-icons/io5";
import { formatDateToIrishDate } from "../../../../../../utilities/formatDateToIrishDate";
import moment from "moment";

interface Props {
  job: IJob;
  logo: any;
}

const WorkDocketDetails = ({ job, logo }: Props) => {
  const toast = useToast();

  const [editingSessionId, setEditingSessionId] = useState<number | null>(null);
  const [editedSession, setEditedSession] = useState<IJobSession | null>(null);

  const updateMutation = useJobSessionMutation(
    () => {
      setEditingSessionId(null);
      setEditedSession(null);
    },
    true,
    job?.id,
  );

  const handleEditSession = (session: IJobSession) => {
    setEditingSessionId(session.id ?? null);
    setEditedSession({ ...session });
  };

  const handleCancelEdit = () => {
    setEditingSessionId(null);
    setEditedSession(null);
  };

  const handleSaveSession = async () => {
    if (!editedSession) return;
    const travelStart = editedSession.travelStart
      ? moment.utc(editedSession.travelStart)
      : null;

    const workStart = editedSession.workStart
      ? moment.utc(editedSession.workStart)
      : null;

    const workEnd = editedSession.workEnd
      ? moment.utc(editedSession.workEnd)
      : null;
    if (travelStart && workStart && travelStart.isAfter(workStart)) {
      toast({
        title: "Invalid session time",
        description: "Travel Start cannot be later than Work Start.",
        status: "error",
        duration: 5000,
        position: "top",
        isClosable: true,
      });
      return;
    }

    if (travelStart && workEnd && travelStart.isAfter(workEnd)) {
      toast({
        title: "Invalid session time",
        description: "Travel Start cannot be later than Work End.",
        status: "error",
        duration: 5000,
        position: "top",
        isClosable: true,
      });
      return;
    }

    if (workStart && workEnd && workStart.isAfter(workEnd)) {
      toast({
        title: "Invalid session time",
        description: "Work Start cannot be later than Work End.",
        status: "error",
        duration: 5000,
        position: "top",
        isClosable: true,
      });
      return;
    }

    await updateMutation.mutateAsync(editedSession);
  };

  const handleSessionChange = (
    field: keyof IJobSession,
    value: string | boolean,
  ) => {
    setEditedSession((previous) =>
      previous ? { ...previous, [field]: value } : previous,
    );
  };

  const parseDateForPicker = (
    value: string | Date | null | undefined,
  ): Date | null => {
    if (!value) return null;

    // Backend values are UTC
    const utcDate = moment.utc(value);

    if (!utcDate.isValid()) return null;

    // Convert UTC to Irish time
    const irishDate = utcDate.tz("Europe/Dublin");

    // DatePicker uses the browser's local timezone.
    // Construct a Date with Irish clock values so it
    // displays correctly regardless of browser timezone.
    return new Date(
      irishDate.year(),
      irishDate.month(),
      irishDate.date(),
      irishDate.hour(),
      irishDate.minute(),
      irishDate.second(),
    );
  };

  const travelStartRef = useRef<any>();
  const workStartRef = useRef<any>();
  const workEndRef = useRef<any>();

  // Sessions included in the PDF
  const includedSessions =
    job?.jobSessions?.filter((session) => session.includeInWorkDocket) ?? [];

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

  const totalTravelMinutes = includedSessions.reduce(
    (total, session) =>
      total + calculateMinutes(session.travelStart, session.travelEnd),
    0,
  );

  const totalWorkMinutes = includedSessions.reduce(
    (total, session) =>
      total + calculateMinutes(session.workStart, session.workEnd),
    0,
  );

  const formatDuration = (minutes: number): string => {
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;

    return `${hours}h ${remainingMinutes}m`;
  };

  const formatSessionDate = (value?: string | Date | null) => {
    const date = parseDateForPicker(value);

    return date ? moment(date).format("DD/MM/YYYY HH:mm") : "-";
  };

  const renderDatePicker = (
    field: "travelStart" | "workStart" | "workEnd",
    pickerRef: React.RefObject<any>,
  ) => (
    <HStack
      spacing={0}
      border="1px"
      borderColor="gray.200"
      borderRadius="6px"
      pl={2}
      pr={3}
      minW="195px"
      onClick={() => pickerRef.current?.setFocus()}
    >
      <DatePicker
        ref={pickerRef}
        selected={parseDateForPicker(editedSession?.[field])}
        onChange={(date: Date | null) => {
          if (!date) return;

          // Read selected clock time without timezone conversion
          const selectedTime = moment(date).format("YYYY-MM-DD HH:mm:ss");

          // Interpret selected time as Irish time and convert to UTC
          const utcDate = moment
            .tz(selectedTime, "YYYY-MM-DD HH:mm:ss", "Europe/Dublin")
            .utc()
            .toISOString();

          setEditedSession((previous) =>
            previous ? { ...previous, [field]: utcDate } : previous,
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
            border="none"
            fontSize="md"
            readOnly
            autoComplete="off"
            _focus={{
              border: "none",
              boxShadow: "none",
            }}
          />
        }
      />
      <Spacer />
      <IoCalendarOutline size={20} color="teal" />
    </HStack>
  );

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

      {/* CLIENT AND JOB DETAILS */}
      <Grid
        bg="white"
        p={4}
        templateColumns={{
          base: "1fr",
          lg: "minmax(0, 2.5fr) minmax(280px, max-content)",
        }}
        gap={6}
      >
        <GridItem>
          <Text fontSize="3xl" fontWeight="bold" mb={5}>
            {job?.client?.name}
          </Text>

          <Flex direction={{ base: "column", md: "row" }} gap={6}>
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

        <GridItem minW={0} maxW={{ base: "100%", lg: "450px" }} w="100%">
          <Box bg="white" p={5} border="1px solid lightgray" borderRadius="6px">
            <Text fontWeight="bold" fontSize="lg" mb={3}>
              Job Details
            </Text>

            <HStack justify="space-between" align="start">
              <Text fontWeight="bold">Job ID</Text>
              <Text color="#484646" fontWeight="500">
                {job?.externalId}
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

      {/* ISSUES */}
      {sectionHeader("ISSUES")}

      <TableContainer>
        <Table variant="simple" border="1px solid #E8F9FB">
          <Thead>
            <Tr>
              <Th {...tableHeadingProps} w="50%">
                Description
              </Th>
              <Th {...tableHeadingProps} w="50%">
                Resolution
              </Th>
            </Tr>
          </Thead>

          <Tbody color="#484646">
            {job?.jobIssues
              ?.filter((issue) => issue.isActive)
              .map((issue) => (
                <Tr key={issue.id}>
                  <Td
                    whiteSpace="normal"
                    overflowWrap="anywhere"
                    verticalAlign="top"
                  >
                    {issue?.description ?? "N/A"}
                  </Td>

                  <Td
                    whiteSpace="normal"
                    overflowWrap="anywhere"
                    verticalAlign="top"
                  >
                    {issue?.resolution ?? "N/A"}
                  </Td>
                </Tr>
              ))}
          </Tbody>
        </Table>
      </TableContainer>

      {/* SESSIONS */}
      {sectionHeader("SESSIONS")}

      <TableContainer>
        <Table variant="simple" border="1px solid #E8F9FB">
          <Thead>
            <Tr>
              <Th {...tableHeadingProps}>#</Th>
              <Th {...tableHeadingProps}>Travel Start</Th>
              <Th {...tableHeadingProps}>Work Start</Th>
              <Th {...tableHeadingProps}>Work End</Th>
              <Th {...tableHeadingProps} textAlign="center">
                Include in Work Docket
              </Th>
              <Th {...tableHeadingProps}>Actions</Th>
            </Tr>
          </Thead>

          <Tbody color="#484646">
            {job?.jobSessions?.map((session, index) => {
              const isEditing = editingSessionId === session.id;

              return (
                <Tr key={session.id}>
                  <Td>{index + 1}</Td>

                  <Td>
                    {isEditing
                      ? renderDatePicker("travelStart", travelStartRef)
                      : formatSessionDate(session.travelStart)}
                  </Td>

                  <Td>
                    {isEditing
                      ? renderDatePicker("workStart", workStartRef)
                      : formatSessionDate(session.workStart)}
                  </Td>

                  <Td>
                    {isEditing
                      ? renderDatePicker("workEnd", workEndRef)
                      : formatSessionDate(session.workEnd)}
                  </Td>

                  <Td textAlign="center">
                    {isEditing ? (
                      <Checkbox
                        isChecked={editedSession?.includeInWorkDocket ?? false}
                        onChange={(e) =>
                          handleSessionChange(
                            "includeInWorkDocket",
                            e.target.checked,
                          )
                        }
                        colorScheme="teal"
                      />
                    ) : (
                      <Checkbox
                        isChecked={session.includeInWorkDocket}
                        isReadOnly
                        colorScheme="teal"
                      />
                    )}
                  </Td>

                  <Td>
                    {isEditing ? (
                      <HStack>
                        <Button
                          size="sm"
                          colorScheme="teal"
                          onClick={handleSaveSession}
                          isLoading={updateMutation.isLoading}
                        >
                          Save
                        </Button>

                        <Button
                          size="sm"
                          variant="outline"
                          onClick={handleCancelEdit}
                          isDisabled={updateMutation.isLoading}
                        >
                          Cancel
                        </Button>
                      </HStack>
                    ) : (
                      <Button
                        size="sm"
                        variant="outline"
                        colorScheme="teal"
                        onClick={() => handleEditSession(session)}
                      >
                        Edit
                      </Button>
                    )}
                  </Td>
                </Tr>
              );
            })}
          </Tbody>
        </Table>
      </TableContainer>

      {/* SESSION TOTALS */}
      <Flex
        justifyContent="flex-end"
        alignItems="center"
        gap={4}
        px={6}
        py={4}
        bg="white"
        flexWrap="wrap"
      >
        <HStack
          spacing={4}
          border="1px solid #D9E2E5"
          borderRadius="6px"
          px={4}
          py={3}
          bg="white"
        >
          <Text fontSize="12px" fontWeight="bold" color="#484646">
            TOTAL TRAVEL TIME
          </Text>

          <Text fontSize="16px" fontWeight="bold" color="black">
            {formatDuration(totalTravelMinutes)}
          </Text>
        </HStack>

        <HStack
          spacing={4}
          border="1px solid #00ABB6"
          borderRadius="6px"
          px={4}
          py={3}
          bg="#E8F9FB"
        >
          <Text fontSize="12px" fontWeight="bold" color="#484646">
            TOTAL WORK TIME
          </Text>

          <Text fontSize="16px" fontWeight="bold" color="black">
            {formatDuration(totalWorkMinutes)}
          </Text>
        </HStack>
      </Flex>

      {/* LINE ITEMS ( view only if there are) */}
      {job?.jobParts?.length > 0 && (
        <>
          {sectionHeader("LINE ITEMS")}

          <TableContainer>
            <Table variant="simple" border="1px solid #E8F9FB">
              <Thead>
                <Tr>
                  <Th {...tableHeadingProps}>Description</Th>
                  <Th {...tableHeadingProps}>Quantity</Th>
                  <Th {...tableHeadingProps}>Unit Cost</Th>
                  <Th {...tableHeadingProps}>Total Cost</Th>
                </Tr>
              </Thead>

              <Tbody color="#484646">
                {job?.jobParts?.map((part, index) => (
                  <Tr key={index}>
                    <Td>{part?.product?.description ?? "N/A"}</Td>
                    <Td>{part?.quantity ?? "N/A"}</Td>
                    <Td>{part?.product?.jobPrice ?? "N/A"}</Td>
                    <Td>
                      {part?.quantity != null && part?.product?.jobPrice != null
                        ? part.quantity * part.product.jobPrice
                        : "N/A"}
                    </Td>
                  </Tr>
                ))}
              </Tbody>
            </Table>
          </TableContainer>
        </>
      )}

      {/* SIGNATURES */}
      <Grid
        templateColumns={{ base: "1fr", md: "1fr 1fr" }}
        gap={8}
        px={6}
        py={8}
        bg="white"
      >
        <GridItem>
          <Text fontSize="lg" fontWeight="bold" mb={3}>
            Engineer Signature
          </Text>

          <Box h="85px" display="flex" alignItems="center">
            {job?.engineerSignature && (
              <Image
                src={job.engineerSignature}
                maxH="75px"
                maxW="220px"
                objectFit="contain"
              />
            )}
          </Box>

          <Divider borderColor="#999999" mb={3} />

          <Text fontWeight="bold">
            Engineer Name: {job?.engineerNameOnSignature ?? "-"}
          </Text>
        </GridItem>

        <GridItem>
          <Text fontSize="lg" fontWeight="bold" mb={3}>
            Client Signature
          </Text>

          <Box h="85px" display="flex" alignItems="center">
            {job?.clientSignature && (
              <Image
                src={job.clientSignature}
                maxH="75px"
                maxW="220px"
                objectFit="contain"
              />
            )}
          </Box>

          <Divider borderColor="#999999" mb={3} />

          <Text fontWeight="bold">
            Client Name: {job?.clientNameOnSignature ?? "-"}
          </Text>
        </GridItem>
      </Grid>
    </Box>
  );
};

export default WorkDocketDetails;
